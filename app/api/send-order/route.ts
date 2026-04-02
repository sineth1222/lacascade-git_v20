import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      table_number,
      date_time,
      experience,
      order_table,
      order_text,
      subtotal,
      item_count,
    } = body;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>New Order — LaCascade</title>
</head>
<body style="margin:0;padding:0;background-color:#0a0a0a;font-family:'Georgia',serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0a0a0a;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:#1a1a1a;border-radius:16px 16px 0 0;padding:48px 40px 36px;text-align:center;border-bottom:1px solid #2a2a2a;">
              <p style="margin:0 0 12px;font-size:11px;letter-spacing:4px;text-transform:uppercase;color:#C4A456;">LaCascade Resort</p>
              <h1 style="margin:0;font-size:28px;font-weight:400;color:#ffffff;letter-spacing:1px;">New Dine-In Order</h1>
              <div style="margin:20px auto 0;width:48px;height:2px;background:#C4A456;opacity:0.6;"></div>
            </td>
          </tr>

          <!-- Experience Badge -->
          <tr>
            <td style="background:#111;padding:0 40px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:24px 0;border-bottom:1px solid #1e1e1e;">
                    <table cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="background:rgba(196,164,86,0.1);border:1px solid rgba(196,164,86,0.3);border-radius:50px;padding:8px 20px;">
                          <p style="margin:0;font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#C4A456;">&#10022; &nbsp;${experience}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Stats Row -->
          <tr>
            <td style="background:#111;padding:24px 40px 0;">
              <p style="margin:0 0 16px;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#555;font-family:sans-serif;">Order summary</p>
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px;">
                <tr>
                  <td width="31%" style="background:rgba(196,164,86,0.08);border:1px solid rgba(196,164,86,0.25);border-radius:10px;padding:16px 20px;text-align:center;">
                    <p style="margin:0 0 6px;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#C4A456;font-family:sans-serif;">Table no.</p>
                    <p style="margin:0;font-size:26px;color:#C4A456;font-weight:400;font-family:sans-serif;">${table_number}</p>
                  </td>
                  <td width="4%"></td>
                  <td width="31%" style="background:#161616;border:1px solid #1e1e1e;border-radius:10px;padding:16px 20px;text-align:center;">
                    <p style="margin:0 0 6px;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#555;font-family:sans-serif;">Date &amp; Time</p>
                    <p style="margin:0;font-size:13px;color:#ffffff;font-weight:400;font-family:sans-serif;">${date_time}</p>
                  </td>
                  <td width="4%"></td>
                  <td width="30%" style="background:#161616;border:1px solid #1e1e1e;border-radius:10px;padding:16px 20px;text-align:center;">
                    <p style="margin:0 0 6px;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#555;font-family:sans-serif;">Total items</p>
                    <p style="margin:0;font-size:22px;color:#ffffff;font-weight:400;font-family:sans-serif;">${item_count}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Order Items Table -->
          <tr>
            <td style="background:#111;padding:20px 40px 0;">
              <p style="margin:0 0 14px;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#555;font-family:sans-serif;">Ordered items</p>
              ${order_table}
            </td>
          </tr>

          <!-- Subtotal Box -->
          <tr>
            <td style="background:#111;padding:14px 40px 0;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:rgba(196,164,86,0.07);border:1px solid rgba(196,164,86,0.2);border-radius:10px;padding:14px 20px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="font-size:13px;color:#888;font-family:sans-serif;">Subtotal (excl. market priced items)</td>
                        <td style="text-align:right;font-size:18px;font-weight:600;color:#C4A456;font-family:sans-serif;">${subtotal}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Notes -->
          <tr>
            <td style="background:#111;padding:16px 40px 36px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#161616;border:1px solid #1e1e1e;border-left:3px solid #C4A456;padding:16px 20px;">
                    <p style="margin:0 0 6px;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#555;font-family:sans-serif;">Order details</p>
                    <p style="margin:0;font-size:13px;color:#aaa;line-height:1.8;font-family:sans-serif;white-space:pre-line;">${order_text}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="background:#111;padding:0 40px;">
              <div style="height:1px;background:#2a2a2a;"></div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#111;border-radius:0 0 16px 16px;padding:28px 40px;text-align:center;">
              <p style="margin:0 0 6px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#C4A456;">LaCascade Resort</p>
              <p style="margin:0;font-size:12px;color:#444;line-height:1.8;font-family:sans-serif;">
                This order was placed via the digital menu at Table ${table_number}.<br/>
                Please action this order promptly.
              </p>
              <div style="margin:20px auto 0;width:32px;height:1px;background:#2a2a2a;"></div>
              <p style="margin:12px 0 0;font-size:10px;color:#333;letter-spacing:1px;font-family:sans-serif;">lacascade.com</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    await transporter.sendMail({
      from: `"LaCascade Menu" <${process.env.SMTP_USER}>`,
      to: process.env.ORDER_TO_EMAIL,
      subject: `New Order — Table ${table_number} | ${date_time}`,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Order email error:", err);
    return NextResponse.json(
      { success: false, error: String(err) },
      { status: 500 },
    );
  }
}
