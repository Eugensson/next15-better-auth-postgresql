import nodemailer from "nodemailer";

const domain = process.env.NEXT_PUBLIC_APP_URL;
const pass = process.env.NODEMAILER_SENDER_PASSWORD;
const emailSender = process.env.NODEMAILER_SENDER_EMAIL;

if (!domain || !emailSender || !pass) {
  throw new Error("Missing email configuration environment variables");
}

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: { user: emailSender, pass },
});

interface SendEmailProps {
  to: string;
  subject: string;
  text: string;
}

export const sendEmail = async ({ to, subject, text }: SendEmailProps) => {
  try {
    await transporter.sendMail({
      from: emailSender,
      to,
      subject,
      html: `<p>${text}</p>`,
    });
  } catch (error) {
    console.error("Error sending email:", error);
  }
};
