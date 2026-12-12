import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action?: string;
      theme?: 'light' | 'dark' | 'auto';
      size?: 'normal' | 'compact' | 'flexible';
      callback?: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export interface TurnstileWidgetHandle {
  reset: () => void;
  getToken: () => string;
}

interface TurnstileWidgetProps {
  action: string;
  theme?: 'light' | 'dark' | 'auto';
  size?: 'normal' | 'compact' | 'flexible';
  className?: string;
  onTokenChange?: (token: string) => void;
}

const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let turnstileScriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstileScript(): Promise<TurnstileApi> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Turnstile cannot load outside the browser.'));
  }

  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }

  if (turnstileScriptPromise) {
    return turnstileScriptPromise;
  }

  turnstileScriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
    );

    const resolveWhenReady = () => {
      if (window.turnstile) {
        resolve(window.turnstile);
        return;
      }
      // Poll briefly in case onload fires just before global attachment
      let attempts = 0;
      const timer = window.setInterval(() => {
        attempts += 1;
        if (window.turnstile) {
          window.clearInterval(timer);
          resolve(window.turnstile);
        } else if (attempts > 50) {
          window.clearInterval(timer);
          turnstileScriptPromise = null;
          reject(new Error('Turnstile API failed to initialize.'));
        }
      }, 100);
    };

    if (existing) {
      existing.addEventListener('load', resolveWhenReady, { once: true });
      existing.addEventListener(
        'error',
        () => {
          turnstileScriptPromise = null;
          reject(new Error('Failed to load Turnstile verification script.'));
        },
        { once: true }
      );
      resolveWhenReady();
      return;
    }

    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = resolveWhenReady;
    script.onerror = () => {
      turnstileScriptPromise = null;
      reject(new Error('Failed to load Turnstile verification script.'));
    };
    document.head.appendChild(script);
  });

  return turnstileScriptPromise;
}

export function getTurnstileSiteKey(): string {
  return (import.meta.env.VITE_TURNSTILE_SITE_KEY || '').trim();
}

export const TurnstileWidget = forwardRef<TurnstileWidgetHandle, TurnstileWidgetProps>(
  ({ action, theme = 'light', size = 'normal', className, onTokenChange }, ref) => {
    const siteKey = getTurnstileSiteKey();
    const containerRef = useRef<HTMLDivElement | null>(null);
    const widgetIdRef = useRef<string | null>(null);
    const tokenRef = useRef<string>('');
    const onTokenChangeRef = useRef(onTokenChange);
    const [loadError, setLoadError] = useState(false);

    onTokenChangeRef.current = onTokenChange;

    const updateToken = (next: string) => {
      tokenRef.current = next;
      onTokenChangeRef.current?.(next);
    };

    useImperativeHandle(
      ref,
      () => ({
        reset: () => {
          updateToken('');
          if (typeof window !== 'undefined' && window.turnstile && widgetIdRef.current) {
            try {
              window.turnstile.reset(widgetIdRef.current);
            } catch {
              // Ignore reset errors if widget was already unmounted
            }
          }
        },
        getToken: () => tokenRef.current,
      }),
      []
    );

    useEffect(() => {
      if (!siteKey || typeof window === 'undefined') {
        return;
      }

      let cancelled = false;

      loadTurnstileScript()
        .then((turnstile) => {
          if (cancelled || !containerRef.current) {
            return;
          }
          if (widgetIdRef.current) {
            try {
              turnstile.remove(widgetIdRef.current);
            } catch {
              // Ignore cleanup errors
            }
            widgetIdRef.current = null;
          }

          const widgetId = turnstile.render(containerRef.current, {
            sitekey: siteKey,
            action,
            theme,
            size,
            callback: (token: string) => {
              if (!cancelled) {
                setLoadError(false);
                updateToken(token);
              }
            },
            'expired-callback': () => {
              if (!cancelled) {
                updateToken('');
              }
            },
            'error-callback': () => {
              if (!cancelled) {
                updateToken('');
              }
            },
          });
          widgetIdRef.current = widgetId;
        })
        .catch(() => {
          if (!cancelled) {
            setLoadError(true);
            updateToken('');
          }
        });

      return () => {
        cancelled = true;
        if (typeof window !== 'undefined' && window.turnstile && widgetIdRef.current) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // Ignore cleanup errors
          }
          widgetIdRef.current = null;
        }
        updateToken('');
      };
    }, [siteKey, action, theme, size]);

    if (!siteKey) {
      return null;
    }

    return (
      <div
        className={className}
        style={{ marginTop: '0.75rem', marginBottom: '0.75rem' }}
      >
        <div ref={containerRef} />
        {loadError && (
          <p
            role="alert"
            style={{
              fontSize: '0.82rem',
              color: '#dc2626',
              marginTop: '0.35rem',
              marginBottom: 0,
            }}
          >
            Security verification could not load. Please refresh and try again.
          </p>
        )}
      </div>
    );
  }
);

TurnstileWidget.displayName = 'TurnstileWidget';
