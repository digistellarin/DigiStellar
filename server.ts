import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import nodemailer from "nodemailer";
import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Redirect www.digistellar.in to digistellar.in (canonical domain)
  app.use((req, res, next) => {
    const host = req.headers.host || "";
    if (host.toLowerCase().startsWith("www.digistellar.in")) {
      return res.redirect(301, `https://digistellar.in${req.originalUrl || req.url}`);
    }
    next();
  });

  // 410 Gone for legacy WordPress URLs (mirrors Vercel Edge middleware.ts)
  const wpRegexes = [
    /^\/wp-admin(\/.*)?$/i,
    /^\/wp-content(\/.*)?$/i,
    /^\/wp-includes(\/.*)?$/i,
    /^\/wp-login\.php$/i,
    /^\/wp-json(\/.*)?$/i,
    /^\/wp-sitemap\.xml$/i,
    /^\/xmlrpc\.php$/i,
    /^\/feed(\/.*)?$/i,
    /^\/comments\/feed(\/.*)?$/i,
    /^\/category(\/.*)?$/i,
    /^\/tag(\/.*)?$/i,
    /^\/author(\/.*)?$/i,
    /^\/sample-page(\/.*)?$/i,
    /^\/index\.php$/i,
  ];

  app.use((req, res, next) => {
    if (wpRegexes.some(r => r.test(req.path))) {
      return res.status(410)
        .set('Content-Type', 'text/html; charset=utf-8')
        .set('X-Robots-Tag', 'noindex')
        .send('<!doctype html><meta name="robots" content="noindex"><title>Gone</title>');
    }
    next();
  });

  // API routes
  app.post("/api/contact", async (req, res) => {
    console.log("Received contact form submission:", req.body);
    const { name, email, mobile, service, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields (name, email, message)" });
    }

    try {
      // Check for Resend API Key first
      if (process.env.RESEND_API_KEY) {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const { data, error } = await resend.emails.send({
          from: 'DigiStellar <onboarding@resend.dev>', // Resend default for unverified domains
          to: 'digistellar.in@gmail.com',
          subject: `New Contact Form Submission from ${name}`,
          html: `
            <h3>New Contact Form Submission</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Mobile:</strong> ${mobile || 'Not provided'}</p>
            <p><strong>Service:</strong> ${service || 'Not specified'}</p>
            <p><strong>Message:</strong> ${message}</p>
          `,
        });

        if (error) {
          console.error("Resend Error:", error);
          return res.status(500).json({ error: "Failed to send email via Resend" });
        }

        console.log("Email sent successfully via Resend:", data);
        return res.json({ success: true, message: "Email sent successfully via Resend" });
      }

      // Fallback to Nodemailer/SMTP
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      console.log("Attempting to send email with config:", {
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: process.env.SMTP_SECURE === "true",
        user: process.env.SMTP_USER ? "SET" : "NOT SET",
        pass: process.env.SMTP_PASS ? "SET" : "NOT SET",
      });

      const mailOptions = {
        from: process.env.SMTP_USER || email,
        to: "digistellar.in@gmail.com",
        subject: `New Contact Form Submission from ${name}`,
        text: `
          Name: ${name}
          Email: ${email}
          Mobile: ${mobile || 'Not provided'}
          Service: ${service || 'Not specified'}
          Message: ${message}
        `,
        html: `
          <h3>New Contact Form Submission</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Mobile:</strong> ${mobile || 'Not provided'}</p>
          <p><strong>Service:</strong> ${service || 'Not specified'}</p>
          <p><strong>Message:</strong> ${message}</p>
        `,
      };

      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        await transporter.sendMail(mailOptions);
        console.log(`Email sent successfully to digistellar.in@gmail.com from ${email}`);
        res.json({ success: true, message: "Email sent successfully" });
      } else {
        // If no SMTP config, we'll just log it and return success for the demo
        console.warn("ATTENTION: Form submission received but SMTP is NOT configured. Email was NOT sent.");
        console.log("Form Data:", { name, email, mobile, service, message });
        res.json({ 
          success: true, 
          message: "Form submitted successfully (Demo mode: SMTP not configured, so no email was actually sent. Please set SMTP_USER and SMTP_PASS in environment variables.)" 
        });
      }
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to send email" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
