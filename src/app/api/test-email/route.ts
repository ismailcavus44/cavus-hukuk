import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    // SMTP ayarlarını environment variable'lardan al
    const smtpUser = process.env.SMTP_USER;
    const smtpPassword = process.env.SMTP_PASSWORD;

    if (!smtpUser || !smtpPassword) {
      console.error('SMTP ayarları eksik: SMTP_USER ve SMTP_PASSWORD environment variable\'ları tanımlı olmalıdır.');
      return NextResponse.json(
        { error: 'E-posta gönderim servisi yapılandırılmamış.' },
        { status: 500 }
      );
    }

    // SMTP transporter oluştur
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: smtpUser,
        pass: smtpPassword
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    // Test email gönder
    const mailOptions = {
      from: smtpUser,
      to: smtpUser,
      subject: 'Test Email - Çavuş Hukuk Bürosu',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #dc2626;">Test Email</h2>
          <p>Bu bir test emailidir. SMTP ayarları çalışıyor!</p>
          <p>Gönderim Tarihi: ${new Date().toLocaleString('tr-TR')}</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { success: true, message: 'Test email başarıyla gönderildi!' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Test email hatası:', error);
    return NextResponse.json(
      { error: `Test email hatası: ${error instanceof Error ? error.message : 'Bilinmeyen hata'}` },
      { status: 500 }
    );
  }
} 