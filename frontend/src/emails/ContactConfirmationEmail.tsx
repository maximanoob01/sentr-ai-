import React from 'react';

export interface ContactConfirmationEmailProps {
  fullName: string;
  inquirySubject?: string;
}

export const ContactConfirmationEmail: React.FC<ContactConfirmationEmailProps> = ({
  fullName,
  inquirySubject = '',
}) => {
  const displayName = fullName.trim() || 'there';
  const cleanSubject = inquirySubject.trim();

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>We received your inquiry | Sentr AI</title>
        <style>{`
          body {
            margin: 0;
            padding: 0;
            background-color: #f4f6fb;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            color: #0f172a;
          }
          @media only screen and (max-width: 600px) {
            .email-outer {
              padding: 20px 12px !important;
            }
            .email-card-inner {
              padding: 28px 20px !important;
            }
            .email-heading {
              font-size: 21px !important;
            }
            .email-btn {
              padding: 12px 24px !important;
            }
          }
        `}</style>
      </head>
      <body style={{ margin: 0, padding: 0, backgroundColor: '#f4f6fb' }}>
        <table
          role="presentation"
          width="100%"
          cellSpacing={0}
          cellPadding={0}
          border={0}
          style={{ backgroundColor: '#f4f6fb' }}
        >
          <tbody>
            <tr>
              <td align="center" className="email-outer" style={{ padding: '36px 16px' }}>
                {/* Top Centered Brand Logo Pill (Above Card, matching reference layout) */}
                <table
                  role="presentation"
                  width="100%"
                  cellSpacing={0}
                  cellPadding={0}
                  border={0}
                  style={{ maxWidth: '520px', marginBottom: '20px' }}
                >
                  <tbody>
                    <tr>
                      <td align="center">
                        <div
                          style={{
                            fontSize: '24px',
                            fontWeight: 800,
                            letterSpacing: '-0.03em',
                            color: '#0f172a',
                            lineHeight: 1.2,
                          }}
                        >
                          Sentr AI
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* Main White Card */}
                <table
                  role="presentation"
                  width="100%"
                  cellSpacing={0}
                  cellPadding={0}
                  border={0}
                  style={{
                    maxWidth: '520px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '16px',
                    overflow: 'hidden',
                  }}
                >
                  <tbody>
                    <tr>
                      <td
                        align="left"
                        className="email-card-inner"
                        style={{ padding: '38px 36px 34px', textAlign: 'left' }}
                      >
                        {/* Centered/Left Headline */}
                        <h1
                          className="email-heading"
                          style={{
                            margin: '0 0 16px',
                            color: '#0f172a',
                            fontSize: '24px',
                            lineHeight: 1.3,
                            fontWeight: 700,
                            letterSpacing: '-0.02em',
                          }}
                        >
                          Thank you for reaching out!
                        </h1>

                        {/* Paragraph 1 */}
                        <p
                          style={{
                            margin: '0 0 14px',
                            color: '#475569',
                            fontSize: '14px',
                            lineHeight: 1.65,
                          }}
                        >
                          Hi <strong style={{ color: '#0f172a' }}>{displayName}</strong>, we&rsquo;ve
                          received your message and appreciate you connecting with Sentr AI.
                        </p>

                        {/* Paragraph 2 */}
                        <p
                          style={{
                            margin: '0 0 24px',
                            color: '#475569',
                            fontSize: '14px',
                            lineHeight: 1.65,
                          }}
                        >
                          Our team is reviewing your request, and one of our specialists will get back
                          to you within <strong style={{ color: '#0f172a' }}>24 hours</strong>.
                        </p>

                        {/* Optional Subject Summary Box */}
                        {cleanSubject ? (
                          <div
                            style={{
                              backgroundColor: '#f8fafc',
                              border: '1px solid #e2e8f0',
                              borderRadius: '10px',
                              padding: '12px 16px',
                              marginBottom: '24px',
                              textAlign: 'left',
                            }}
                          >
                            <div
                              style={{
                                color: '#64748b',
                                fontSize: '10px',
                                fontWeight: 700,
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                marginBottom: '4px',
                              }}
                            >
                              Your Inquiry
                            </div>
                            <div
                              style={{
                                color: '#0f172a',
                                fontSize: '13px',
                                fontWeight: 600,
                                lineHeight: 1.45,
                              }}
                            >
                              {cleanSubject}
                            </div>
                          </div>
                        ) : null}

                        {/* Pill-style CTA Button without arrow */}
                        <div style={{ marginBottom: '22px', textAlign: 'center' }}>
                          <a
                            href="https://sentrai.in"
                            className="email-btn"
                            style={{
                              display: 'inline-block',
                              backgroundColor: '#2563eb',
                              color: '#ffffff',
                              textDecoration: 'none',
                              fontSize: '14px',
                              fontWeight: 600,
                              padding: '12px 28px',
                              borderRadius: '9999px',
                            }}
                          >
                            Explore Sentr AI
                          </a>
                        </div>

                        {/* Subtle Automated Mail Notice */}
                        <p
                          style={{
                            margin: 0,
                            color: '#64748b',
                            fontSize: '12px',
                            lineHeight: 1.6,
                          }}
                        >
                          Note: This is an automated email — please do not reply to this mail. For any
                          follow-ups, contact us at{' '}
                          <a
                            href="mailto:info@sentrai.in"
                            style={{ color: '#2563eb', textDecoration: 'none' }}
                          >
                            info@sentrai.in
                          </a>
                          .
                        </p>
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* Centered Muted Footer Below Card (matching reference layout) */}
                <table
                  role="presentation"
                  width="100%"
                  cellSpacing={0}
                  cellPadding={0}
                  border={0}
                  style={{ maxWidth: '520px', marginTop: '20px' }}
                >
                  <tbody>
                    <tr>
                      <td
                        align="center"
                        style={{
                          color: '#94a3b8',
                          fontSize: '11px',
                          lineHeight: 1.65,
                        }}
                      >
                        <div style={{ fontWeight: 600, color: '#64748b' }}>Sentr AI</div>
                        <div>F2, Sector-8, Noida, Uttar Pradesh, India &middot; info@sentrai.in</div>
                        <div style={{ marginTop: '6px' }}>
                          This is an automated email from noreply@sentrai.in. Please do not reply to
                          this mail.
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </html>
  );
};
