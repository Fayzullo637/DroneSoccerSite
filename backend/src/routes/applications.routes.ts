import { Router, Request, Response } from "express";
import multer from "multer";
import nodemailer from "nodemailer";
import { readJson, writeJson } from "../utils/fileStore";
import { Application } from "../models";
import { createUser, generatePassword, getUserByEmail } from "../services/user.service";
import { escapeHtml } from "../utils/sanitize";
import { rateLimit } from "../middleware/rateLimit";

const router = Router();
const FILE = "applications.json";

const upload = multer();

const experienceLabels: Record<string, string> = {
  none: "No Experience",
  beginner: "Beginner (0-6 months)",
  intermediate: "Intermediate (6-24 months)",
  advanced: "Advanced (2+ years)",
  professional: "Professional",
};

const courseLabels: Record<string, string> = {
  general: "General Drone Course",
  racing: "Drone Racing",
  "soccer-40": "Drone Soccer - Class 40",
  "soccer-20": "Drone Soccer - Class 20",
};

/**
 * @swagger
 * /api/apply:
 *   post:
 *     tags: [Applications]
 *     summary: Submit a student application
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [firstName, lastName, email, age, experience, course]
 *             properties:
 *               firstName: { type: string }
 *               lastName: { type: string }
 *               email: { type: string, format: email }
 *               phone: { type: string }
 *               telegram: { type: string }
 *               age: { type: string }
 *               guardianName: { type: string, description: "Required under 18" }
 *               guardianPhone: { type: string, description: "Required under 18" }
 *               guardianConsent: { type: string, enum: ["yes"], description: "Required under 18" }
 *               experience: { type: string, enum: [none, beginner, intermediate, advanced, professional] }
 *               course: { type: string, enum: [general, racing, soccer-40, soccer-20] }
 *               message: { type: string }
 *     responses:
 *       201: { description: "Application submitted" }
 *       400: { description: "Validation error" }
 *       429: { description: "Rate limited" }
 */
router.post(
  "/",
  rateLimit({ windowMs: 5 * 60 * 1000, max: 1, prefix: "apply" }),
  upload.none(),
  async (req: Request, res: Response) => {
    try {
      const body = req.body;

      // Validate required fields
      const required = ["firstName", "lastName", "email", "age", "experience", "course"];
      for (const field of required) {
        if (!body[field] || String(body[field]).trim() === "") {
          res.status(400).json({ error: `Field "${field}" is required` });
          return;
        }
      }

      // One way to reach the applicant besides email is enough
      if (!body.phone?.trim() && !body.telegram?.trim()) {
        res.status(400).json({ error: "Enter a phone number or a Telegram username" });
        return;
      }

      const age = Number(body.age);
      if (!Number.isInteger(age) || age < 1 || age > 120) {
        res.status(400).json({ error: "Invalid age" });
        return;
      }
      const isMinor = age < 18;
      if (isMinor && (!body.guardianName?.trim() || !body.guardianPhone?.trim() || body.guardianConsent !== "yes")) {
        res.status(400).json({ error: "Applicants under 18 need a parent's name, phone number and consent" });
        return;
      }

      // Validate experience and course
      if (!experienceLabels[body.experience]) {
        res.status(400).json({ error: "Invalid experience value" });
        return;
      }
      if (!courseLabels[body.course]) {
        res.status(400).json({ error: "Invalid course value" });
        return;
      }

      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(body.email)) {
        res.status(400).json({ error: "Invalid email address" });
        return;
      }

      const submittedAt = new Date().toISOString();
      const applications = await readJson<Application>(FILE);
      const maxId = applications.reduce((m, a) => Math.max(m, parseInt(a.id) || 0), 0);
      const appId = String(maxId + 1);

      const application: Application = {
        id: appId,
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        phone: body.phone || "",
        telegram: body.telegram || "",
        age: body.age,
        ...(isMinor && {
          guardianName: body.guardianName,
          guardianPhone: body.guardianPhone,
          guardianConsent: body.guardianConsent,
        }),
        experience: body.experience,
        course: body.course,
        message: body.message || "",
        submittedAt,
      };

      applications.push(application);
      await writeJson(FILE, applications);

      // Create student account
      let studentPassword: string | null = null;
      const existingUser = await getUserByEmail(body.email);
      if (!existingUser) {
        studentPassword = generatePassword();
        await createUser({
          email: body.email,
          password: studentPassword,
          name: `${body.firstName} ${body.lastName}`,
          applicationId: appId,
        });
      }

      // Send emails (fire and forget)
      sendEmails(body, submittedAt, studentPassword).catch(console.error);

      res.status(201).json({ success: true, message: "Application submitted successfully" });
    } catch (error) {
      console.error("Failed to process application:", error);
      res.status(500).json({ error: "Failed to process application" });
    }
  }
);

async function sendEmails(body: any, submittedAt: string, studentPassword: string | null) {
  const smtpEmail = process.env.SMTP_EMAIL;
  const smtpPassword = process.env.SMTP_PASSWORD;
  const notificationEmail = process.env.NOTIFICATION_EMAIL;
  if (!smtpEmail || !smtpPassword || !notificationEmail) return;

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    requireTLS: true,
    auth: { user: smtpEmail, pass: smtpPassword },
  });

  // Admin notification
  await transporter.sendMail({
    from: `"DroneSoccer" <${smtpEmail}>`,
    to: notificationEmail,
    subject: `New Application: ${body.firstName} ${body.lastName} - ${courseLabels[body.course] || body.course}`,
    html: `<p><strong>${escapeHtml(body.firstName)} ${escapeHtml(body.lastName)}</strong> applied for ${courseLabels[body.course]}.</p>
           <p>Email: ${escapeHtml(body.email)} | Phone: ${escapeHtml(body.phone || "—")} | Telegram: ${escapeHtml(body.telegram || "—")}</p>`,
  });

  // Student welcome email
  if (studentPassword) {
    const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
    await transporter.sendMail({
      from: `"DroneSoccer" <${smtpEmail}>`,
      to: body.email,
      subject: "Your DroneSoccer account has been created",
      html: `<p>Hi ${escapeHtml(body.firstName)},</p>
             <p>Your account is ready.</p>
             <p><strong>Email:</strong> ${escapeHtml(body.email)}<br>
             <strong>Password:</strong> ${escapeHtml(studentPassword)}</p>
             <p><a href="${frontendUrl}/auth/login">Log in here</a></p>`,
    });
  }
}

export default router;
