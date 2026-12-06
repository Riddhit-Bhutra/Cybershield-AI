// RECONSTRUCTED (not in the project report)
// If SMTP_* env vars are set, real emails are sent.
// Otherwise emails are only printed in the server console (handy for local testing:
// you can copy the OTP from the console).
import nodemailer from "nodemailer";

const hasSmtp = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;

const transporter = hasSmtp
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : {
      sendMail: async (mail) => {
        console.log("\n[MAIL - SMTP not configured, printing instead]");
        console.log("To:", mail.to);
        console.log("Subject:", mail.subject);
        console.log(mail.text);
        console.log("[/MAIL]\n");
        return { messageId: "console" };
      },
    };

export default transporter;
