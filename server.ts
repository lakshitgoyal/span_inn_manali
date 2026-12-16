import dotenv from 'dotenv';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import nodemailer from 'nodemailer';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, 'data');
const ENQUIRY_LOG_FILE = path.join(DATA_DIR, 'enquiries.log.jsonl');
const DELIVERY_LOG_FILE = path.join(DATA_DIR, 'enquiry-delivery.log.jsonl');

const ALLOWED_ROOM_REQUIREMENTS = new Set([
  'Deluxe',
  'Premier',
  'Junior Family Suite',
  'Executive Family Suite',
  'Not sure',
]);

interface EnquiryPayload {
  checkIn: string;
  checkOut: string;
  adults: number;
  childrenCount: number;
  childAges: number[];
  roomRequirement: string;
  roomsCount: number;
  fullName: string;
  phone: string;
  email: string;
  specialRequests: string;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function formatSummaryText(referenceId: string, submittedAt: string, data: EnquiryPayload): string {
  const childLine =
    data.childrenCount > 0
      ? `${data.childrenCount} (ages: ${data.childAges.map((age) => `${age} yr`).join(', ')})`
      : '0';

  return [
    `Enquiry Reference: ${referenceId}`,
    `Submitted At: ${submittedAt}`,
    `Hotel: Span Inn & Suites by Alivaa, Manali`,
    '',
    `Guest Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    '',
    `Check-in Date: ${data.checkIn}`,
    `Check-out Date: ${data.checkOut}`,
    `Adults: ${data.adults}`,
    `Children: ${childLine}`,
    `Room Requirement: ${data.roomRequirement}`,
    `Number of Rooms: ${data.roomsCount}`,
    `Special Requests: ${data.specialRequests.trim() || 'None'}`,
    '',
    'Direct Reservations: +91 78078 81071 / +91 78078 81076',
    'Booking Policy: Completed by phone or WhatsApp (no online payments).',
  ].join('\n');
}

async function appendLogLine(filePath: string, entry: Record<string, unknown>): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.appendFile(filePath, `${JSON.stringify(entry)}\n`, 'utf8');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/enquiries', async (req, res) => {
    const raw = req.body ?? {};
    const checkIn = typeof raw.checkIn === 'string' ? raw.checkIn.trim() : '';
    const checkOut = typeof raw.checkOut === 'string' ? raw.checkOut.trim() : '';
    const adults = Number(raw.adults);
    const childrenCount = Number(raw.childrenCount ?? 0);
    const rawAges = Array.isArray(raw.childAges) ? raw.childAges : [];
    const childAges = rawAges.map((age: unknown) => Number(age));
    const roomRequirement =
      typeof raw.roomRequirement === 'string' ? raw.roomRequirement.trim() : 'Not sure';
    const roomsCount = Number(raw.roomsCount ?? 1);
    const fullName = typeof raw.fullName === 'string' ? raw.fullName.trim() : '';
    const phone = typeof raw.phone === 'string' ? raw.phone.trim() : '';
    const email = typeof raw.email === 'string' ? raw.email.trim() : '';
    const specialRequests =
      typeof raw.specialRequests === 'string' ? raw.specialRequests.trim() : '';

    const fieldErrors: Record<string, string> = {};
    if (!checkIn) fieldErrors.checkIn = 'Check-in date is required.';
    if (!checkOut) fieldErrors.checkOut = 'Check-out date is required.';
    if (checkIn && checkOut && checkOut <= checkIn) {
      fieldErrors.checkOut = 'Check-out date must be after check-in date.';
    }
    if (!Number.isInteger(adults) || adults < 1 || adults > 40) {
      fieldErrors.adults = 'Number of adults must be at least 1.';
    }
    if (!Number.isInteger(childrenCount) || childrenCount < 0 || childrenCount > 15) {
      fieldErrors.childrenCount = 'Number of children must be 0 or more.';
    }
    if (childrenCount > 0) {
      if (childAges.length !== childrenCount) {
        fieldErrors.childAges = 'Please provide an age for each child.';
      } else if (childAges.some((age: number) => !Number.isFinite(age) || age < 0 || age > 17)) {
        fieldErrors.childAges = 'Each child age must be between 0 and 17.';
      }
    }
    if (!ALLOWED_ROOM_REQUIREMENTS.has(roomRequirement)) {
      fieldErrors.roomRequirement = 'Please select a valid room requirement.';
    }
    if (!Number.isInteger(roomsCount) || roomsCount < 1 || roomsCount > 20) {
      fieldErrors.roomsCount = 'Number of rooms must be at least 1.';
    }
    if (!fullName) fieldErrors.fullName = 'Full name is required.';
    if (!phone || phone.replace(/[^\d+]/g, '').length < 7) {
      fieldErrors.phone = 'Valid phone number is required.';
    }
    if (!email || !isValidEmail(email)) {
      fieldErrors.email = 'Valid email address is required.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({ ok: false, errors: fieldErrors });
      return;
    }

    const payload: EnquiryPayload = {
      checkIn,
      checkOut,
      adults,
      childrenCount,
      childAges: childAges.slice(0, childrenCount),
      roomRequirement,
      roomsCount,
      fullName,
      phone,
      email,
      specialRequests,
    };

    const referenceId = `SIM-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const bookingContact =
      process.env.BOOKING_CONTACT_EMAIL?.trim() || '[booking contact email]';
    const backupContact = process.env.BOOKING_BACKUP_EMAIL?.trim() || '[backup email]';
    const hasValidBookingEmail = isValidEmail(bookingContact);
    const hasValidBackupEmail = isValidEmail(backupContact);

    // Step 1: Durably log the submission BEFORE attempting email delivery so no submission is lost.
    try {
      await appendLogLine(ENQUIRY_LOG_FILE, {
        referenceId,
        submittedAt,
        bookingContact,
        backupContact: hasValidBackupEmail ? backupContact : null,
        payload,
      });
    } catch (logError) {
      console.error('Failed to persist enquiry log:', logError);
      res.status(500).json({
        ok: false,
        message:
          'We could not record your enquiry right now. Please call +91 78078 81071 or +91 78078 81076 directly.',
      });
      return;
    }

    // Step 2: Attempt email delivery (to hotel booking contact + backup + guest confirmation).
    let hotelEmailSent = false;
    let guestConfirmationSent = false;
    let deliveryStatus: 'sent' | 'logged_delivery_pending' | 'logged_email_failed' =
      'logged_delivery_pending';
    let deliveryNote =
      'Your enquiry has been securely logged. Email dispatch awaits live booking contact & SMTP configuration.';

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpFrom =
      process.env.SMTP_FROM?.trim() ||
      (smtpUser ? `Span Inn & Suites by Alivaa <${smtpUser}>` : 'noreply@spaninnmanali.com');

    if (smtpHost && smtpUser && smtpPass && hasValidBookingEmail) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: process.env.SMTP_SECURE === 'true',
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const summaryText = formatSummaryText(referenceId, submittedAt, payload);

        await transporter.sendMail({
          from: smtpFrom,
          to: bookingContact,
          cc: hasValidBackupEmail ? backupContact : undefined,
          replyTo: payload.email,
          subject: `Booking Enquiry (${referenceId}) — ${payload.fullName} (${payload.checkIn} to ${payload.checkOut})`,
          text: `New booking enquiry received via Span Inn & Suites by Alivaa website:\n\n${summaryText}`,
        });
        hotelEmailSent = true;

        await transporter.sendMail({
          from: smtpFrom,
          to: payload.email,
          subject: `Your Booking Enquiry Summary (${referenceId}) — Span Inn & Suites by Alivaa, Manali`,
          text: [
            `Dear ${payload.fullName},`,
            '',
            'Thank you for enquiring with Span Inn & Suites by Alivaa, Manali.',
            'We have received your stay details and our reservations team will reach out shortly via phone or WhatsApp with the best direct rates and payment details.',
            '',
            summaryText,
            '',
            'Warm regards,',
            'Reservations Desk — Span Inn & Suites by Alivaa',
            'Phone: +91 78078 81071 / +91 78078 81076',
          ].join('\n'),
        });
        guestConfirmationSent = true;
        deliveryStatus = 'sent';
        deliveryNote =
          'Your enquiry was sent to our reservations team and a confirmation summary has been emailed to you.';
      } catch (mailError) {
        console.error('Enquiry email delivery failed (submission remains logged):', mailError);
        deliveryStatus = 'logged_email_failed';
        deliveryNote =
          'Your enquiry has been safely logged on our system, though automated email delivery could not complete right now. Please feel free to call +91 78078 81071 or message us on WhatsApp with your reference number.';
        await appendLogLine(DELIVERY_LOG_FILE, {
          referenceId,
          timestamp: new Date().toISOString(),
          status: 'email_failed',
          error: mailError instanceof Error ? mailError.message : 'Unknown SMTP error',
        }).catch(() => {});
      }
    } else {
      await appendLogLine(DELIVERY_LOG_FILE, {
        referenceId,
        timestamp: new Date().toISOString(),
        status: 'logged_pending_smtp_or_email',
        hasValidBookingEmail,
        hasSmtpConfig: Boolean(smtpHost && smtpUser && smtpPass),
      }).catch(() => {});
    }

    res.status(201).json({
      ok: true,
      referenceId,
      submittedAt,
      logged: true,
      hotelEmailSent,
      guestConfirmationSent,
      deliveryStatus,
      deliveryNote,
      bookingContact,
      backupContact: hasValidBackupEmail ? backupContact : undefined,
    });
  });

  const isDev = process.env.NODE_ENV === 'development';
  if (isDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Span Inn & Suites server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
