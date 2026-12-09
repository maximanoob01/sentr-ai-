import React from 'react';

export interface CareerApplicationEmailProps {
  fullName: string;
  positionTitle: string;
}

export const CareerApplicationEmail: React.FC<CareerApplicationEmailProps> = ({
  fullName,
  positionTitle,
}) => {
  const displayName = fullName.trim() || 'there';
  const displayPosition = positionTitle.trim() || 'Open Position';

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Application Submitted | Sentr AI</title>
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
                {/* Top Centered Brand Heading */}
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
                          Application submitted!
                        </h1>

                        <p
                          style={{
                            margin: '0 0 14px',
                            color: '#475569',
                            fontSize: '14px',
                            lineHeight: 1.65,
                          }}
                        >
                          Hi <strong style={{ color: '#0f172a' }}>{displayName}</strong>, thank you for
                          applying for the <strong style={{ color: '#0f172a' }}>{displayPosition}</strong>{' '}
                          position at Sentr AI.
                        </p>

                        <div
                          style={{
                            backgroundColor: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: '10px',
                            padding: '12px 16px',
                            marginBottom: '20px',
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
                            Position Applied For
                          </div>
                          <div
                            style={{
                              color: '#0f172a',
                              fontSize: '13px',
                              fontWeight: 600,
                              lineHeight: 1.45,
                            }}
                          >
                            {displayPosition}
                          </div>
                        </div>

                        <p
                          style={{
                            margin: '0 0 24px',
                            color: '#475569',
                            fontSize: '14px',
                            lineHeight: 1.65,
                          }}
                        >
                          We have received your application. If you&rsquo;re shortlisted, our HR team will
                          reach out to you directly with the next steps.
                        </p>

                        {/* Pill-style CTA Button without arrow */}
                        <div style={{ marginBottom: '22px', textAlign: 'center' }}>
                          <a
                            href="https://sentrai.in/company/careers"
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
                            Explore Careers
                          </a>
                        </div>

                        <p
                          style={{
                            margin: 0,
                            color: '#64748b',
                            fontSize: '12px',
                            lineHeight: 1.6,
                          }}
                        >
                          Note: This is an automated mail — please do not reply to this email.
                        </p>
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* Centered Muted Footer Below Card */}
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
                        <div style={{ fontWeight: 600, color: '#64748b' }}>Sentr AI Careers</div>
                        <div>F2, Sector-8, Noida, Uttar Pradesh, India &middot; careers@sentrai.in</div>
                        <div style={{ marginTop: '6px' }}>
                          This is an automated mail from careers@sentrai.in. Please do not reply to this.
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
