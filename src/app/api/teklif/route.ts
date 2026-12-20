import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

interface QuoteRequestBody {
  fullName?: string;
  phone?: string;
  serviceType?: string;
  message?: string;
}

const ALLOWED_SERVICES = new Set([
  'Personel Taşımacılığı',
  'Öğrenci Taşımacılığı',
  'Özel Taşımacılık',
  'Diğer',
]);

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as QuoteRequestBody;

    const fullName = (body.fullName ?? '').trim();
    const phone = (body.phone ?? '').trim();
    const serviceType = (body.serviceType ?? 'Personel Taşımacılığı').trim();
    const message = (body.message ?? '').trim();

    if (fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Lütfen geçerli bir ad ve soyad giriniz.' },
        { status: 400 }
      );
    }

    if (phone.length < 7) {
      return NextResponse.json(
        { ok: false, error: 'Lütfen geçerli bir telefon numarası giriniz.' },
        { status: 400 }
      );
    }

    const normalizedService = ALLOWED_SERVICES.has(serviceType)
      ? serviceType
      : 'Diğer';

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpSecure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === 'true'
        : smtpPort === 465;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const mailTo = process.env.MAIL_TO || 'info@hocaogullariturizm.com.tr';
    const mailFrom =
      process.env.MAIL_FROM ||
      `"Hocaoğulları Turizm Web" <${smtpUser || 'teklif@hocaogullariturizm.com.tr'}>`;

    if (!smtpHost || !smtpUser || !smtpPass) {
      console.error('[TEKLIF_TALEBI] SMTP ortam değişkenleri eksik (.env.local).');
      return NextResponse.json(
        {
          ok: false,
          error:
            'Teklif mesajı gönderilemedi. Lütfen telefon hattımızdan bize ulaşınız.',
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const submittedAt = new Intl.DateTimeFormat('tr-TR', {
      dateStyle: 'long',
      timeStyle: 'short',
      timeZone: 'Europe/Istanbul',
    }).format(new Date());

    const safeName = escapeHtml(fullName);
    const safePhone = escapeHtml(phone);
    const safeService = escapeHtml(normalizedService);
    const safeMessage = message
      ? escapeHtml(message).replace(/\n/g, '<br />')
      : '<em>Mesaj belirtilmedi.</em>';

    await transporter.sendMail({
      from: mailFrom,
      to: mailTo,
      subject: `Yeni Teklif Talebi: ${normalizedService} — ${fullName}`,
      text: [
        'Hocaoğulları Turizm Web Sitesi — Yeni Teklif Talebi',
        '--------------------------------------------------',
        `Ad ve Soyad : ${fullName}`,
        `Telefon     : ${phone}`,
        `Hizmet Türü : ${normalizedService}`,
        `Tarih       : ${submittedAt}`,
        '',
        'Mesaj:',
        message || '(Mesaj belirtilmedi)',
      ].join('\n'),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background-color: #F8FAFC; padding: 32px 16px;">
          <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; overflow: hidden; border: 1px solid #E2E8F0;">
            <div style="background: #0F2557; padding: 24px 28px; color: #FFFFFF;">
              <div style="font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #94A3B8; font-weight: 600;">
                Hocaoğulları Turizm Web Sitesi
              </div>
              <h1 style="margin: 6px 0 0; font-size: 20px; font-weight: 700; color: #FFFFFF;">
                Yeni Teklif Talebi
              </h1>
            </div>

            <div style="padding: 28px;">
              <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #1E293B;">
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; color: #64748B; width: 140px;">Ad ve Soyad</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; font-weight: 600;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; color: #64748B;">Telefon</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; font-weight: 600;">
                    <a href="tel:${safePhone}" style="color: #2563EB; text-decoration: none;">${safePhone}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; color: #64748B;">Hizmet Türü</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; font-weight: 600;">${safeService}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; color: #64748B;">Gönderim Tarihi</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9;">${submittedAt}</td>
                </tr>
              </table>

              <div style="margin-top: 20px; padding: 16px; background: #F8FAFC; border-radius: 12px; border: 1px solid #E2E8F0;">
                <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #64748B; margin-bottom: 8px;">
                  Mesaj
                </div>
                <div style="font-size: 14px; line-height: 1.6; color: #334155;">
                  ${safeMessage}
                </div>
              </div>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json(
      {
        ok: true,
        message: 'Teklif talebiniz başarıyla alındı. En kısa sürede dönüş yapılacaktır.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[TEKLIF_TALEBI_HATA]', error);
    return NextResponse.json(
      {
        ok: false,
        error: 'E-posta gönderilirken bir sorun oluştu. Lütfen daha sonra tekrar deneyiniz.',
      },
      { status: 500 }
    );
  }
}
