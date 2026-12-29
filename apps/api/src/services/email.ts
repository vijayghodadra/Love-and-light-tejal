import nodemailer from 'nodemailer';
import { config } from 'dotenv';

config();

interface EmailOptions {
  to: string;
  subject: string;
  type: string;
  data: Record<string, any>;
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.example.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER || 'your-email@example.com',
    pass: process.env.SMTP_PASS || 'your-password',
  },
});

const getEmailTemplate = (type: string, data: Record<string, any>) => {
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
  
  switch (type) {
    case 'welcome':
      return {
        subject: 'Welcome to Premium Coaching!',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: 'Open Sans', Arial, sans-serif; background: #FAF9F6; padding: 40px; }
              .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(75, 63, 107, 0.15); }
              h1 { color: #4B3F6B; font-family: 'Playfair Display', serif; }
              .button { display: inline-block; background: #D4AF37; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; margin: 20px 0; }
              .footer { margin-top: 30px; color: #666; font-size: 14px; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>Welcome to Premium Coaching, ${data.name || 'there'}!</h1>
              <p>Thank you for joining our community of high-achieving professionals.</p>
              <p>We're excited to help you achieve your goals in health, relationships, and wealth.</p>
              <a href="${frontendUrl}/account/dashboard" class="button">Get Started</a>
              <div class="footer">
                <p>Best regards,<br>The Premium Coaching Team</p>
              </div>
            </div>
          </body>
          </html>
        `,
      };

    case 'verification':
      return {
        subject: 'Verify Your Email - Premium Coaching',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: 'Open Sans', Arial, sans-serif; background: #FAF9F6; padding: 40px; }
              .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(75, 63, 107, 0.15); }
              h1 { color: #4B3F6B; font-family: 'Playfair Display', serif; }
              .button { display: inline-block; background: #D4AF37; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; margin: 20px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>Verify Your Email</h1>
              <p>Hi ${data.name || 'there'},</p>
              <p>Please verify your email address to get started:</p>
              <a href="${frontendUrl}/verify-email?token=${data.token}" class="button">Verify Email</a>
              <p>Or copy this link: ${frontendUrl}/verify-email?token=${data.token}</p>
            </div>
          </body>
          </html>
        `,
      };

    case 'password_reset':
      return {
        subject: 'Reset Your Password - Premium Coaching',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: 'Open Sans', Arial, sans-serif; background: #FAF9F6; padding: 40px; }
              .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(75, 63, 107, 0.15); }
              h1 { color: #4B3F6B; font-family: 'Playfair Display', serif; }
              .button { display: inline-block; background: #D4AF37; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; margin: 20px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>Reset Your Password</h1>
              <p>Hi ${data.name || 'there'},</p>
              <p>Click the button below to reset your password:</p>
              <a href="${frontendUrl}/reset-password?token=${data.token}" class="button">Reset Password</a>
              <p>This link expires in 1 hour.</p>
            </div>
          </body>
          </html>
        `,
      };

    case 'payment_confirmation':
      return {
        subject: 'Payment Confirmed - Premium Coaching',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: 'Open Sans', Arial, sans-serif; background: #FAF9F6; padding: 40px; }
              .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(75, 63, 107, 0.15); }
              h1 { color: #4B3F6B; font-family: 'Playfair Display', serif; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>Payment Confirmed!</h1>
              <p>Thank you for your purchase, ${data.name || 'there'}!</p>
              <p>Your payment of £${data.amount} has been successfully processed.</p>
              <p>You can now access your ${data.product} in your dashboard.</p>
              <a href="${frontendUrl}/account/dashboard" class="button" style="display:inline-block;background:#D4AF37;color:white;padding:14px 28px;text-decoration:none;border-radius:8px;margin:20px 0;">View Dashboard</a>
            </div>
          </body>
          </html>
        `,
      };

    case 'session_reminder':
      return {
        subject: `Reminder: ${data.sessionTitle} - Tomorrow`,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: 'Open Sans', Arial, sans-serif; background: #FAF9F6; padding: 40px; }
              .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(75, 63, 107, 0.15); }
              h1 { color: #4B3F6B; font-family: 'Playfair Display', serif; }
              .button { display: inline-block; background: #D4AF37; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; margin: 20px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>Session Reminder</h1>
              <p>Hi ${data.name || 'there'},</p>
              <p>This is a reminder about your upcoming session:</p>
              <h2>${data.sessionTitle}</h2>
              <p><strong>Date:</strong> ${data.sessionDate}</p>
              <p><strong>Time:</strong> ${data.sessionTime}</p>
              <a href="${data.joinLink}" class="button">Join Session</a>
            </div>
          </body>
          </html>
        `,
      };

    case 'recording_available':
      return {
        subject: `Recording Available: ${data.sessionTitle}`,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: 'Open Sans', Arial, sans-serif; background: #FAF9F6; padding: 40px; }
              .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(75, 63, 107, 0.15); }
              h1 { color: #4B3F6B; font-family: 'Playfair Display', serif; }
              .button { display: inline-block; background: #D4AF37; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; margin: 20px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>Recording Now Available</h1>
              <p>Hi ${data.name || 'there'},</p>
              <p>The recording for "${data.sessionTitle}" is now available.</p>
              <a href="${frontendUrl}/account/sessions" class="button">Watch Recording</a>
            </div>
          </body>
          </html>
        `,
      };

    case 'vip_application_received':
      return {
        subject: 'VIP Application Received - Premium Coaching',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: 'Open Sans', Arial, sans-serif; background: #FAF9F6; padding: 40px; }
              .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(75, 63, 107, 0.15); }
              h1 { color: #4B3F6B; font-family: 'Playfair Display', serif; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>VIP Application Received</h1>
              <p>Hi ${data.name || 'there'},</p>
              <p>Thank you for your interest in our VIP Coaching program.</p>
              <p>We've received your application and our team will review it shortly.</p>
              <p>You'll hear back from us within 48 hours.</p>
            </div>
          </body>
          </html>
        `,
      };

    case 'vip_accepted':
      return {
        subject: 'Welcome to VIP Coaching - Premium Coaching',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: 'Open Sans', Arial, sans-serif; background: #FAF9F6; padding: 40px; }
              .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(75, 63, 107, 0.15); }
              h1 { color: #4B3F6B; font-family: 'Playfair Display', serif; }
              .button { display: inline-block; background: #D4AF37; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; margin: 20px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>Congratulations! You're In!</h1>
              <p>Hi ${data.name || 'there'},</p>
              <p>We're thrilled to welcome you to our VIP Coaching program!</p>
              <p>Your application has been approved. Click below to schedule your initial consultation:</p>
              <a href="${frontendUrl}/vip-coaching" class="button">Schedule Consultation</a>
            </div>
          </body>
          </html>
        `,
      };

    default:
      return {
        subject: 'Premium Coaching',
        html: `<p>${data.message || 'Thank you for being part of Premium Coaching.'}</p>`,
      };
  }
};

export const sendEmail = async ({ to, subject, type, data }: EmailOptions) => {
  try {
    const template = getEmailTemplate(type, data);
    
    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'noreply@premiumcoaching.co.uk',
      to,
      subject: subject || template.subject,
      html: template.html,
    });

    console.log(`Email sent to ${to}: ${type}`);
    return true;
  } catch (error) {
    console.error('Email sending error:', error);
    return false;
  }
};

export default { sendEmail };
