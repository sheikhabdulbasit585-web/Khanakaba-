import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import { GoogleGenAI } from '@google/genai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ADMIN_EMAIL = 'sheikhabdulbasit585@gmail.com';

interface EmailLogEntry {
  id: string;
  to: string;
  subject: string;
  message: string;
  status: 'sent' | 'failed' | 'simulated';
  timestamp: string;
  error?: string;
}

const notificationLogs: EmailLogEntry[] = [];

// Configure Nodemailer transporter for Gmail / SMTP relay
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT) || 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER || process.env.GMAIL_USER || 'projecttagdeed.notify@gmail.com',
    pass: process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || 'secure_app_password_placeholder'
  }
});

// Initialize server-side GoogleGenAI client with API key and telemetry user agent
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
});

async function sendRealEmail(to: string, subject: string, htmlContent: string, plainMessage: string): Promise<{ success: boolean; error?: string }> {
  const entryId = 'log_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6);
  const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);

  try {
    if (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD) {
      await transporter.sendMail({
        from: `"PROJECT TAGDEED Notification System" <${process.env.SMTP_USER || ADMIN_EMAIL}>`,
        to: to,
        subject: subject,
        text: plainMessage,
        html: htmlContent
      });

      const log: EmailLogEntry = { id: entryId, to, subject, message: plainMessage, status: 'sent', timestamp };
      notificationLogs.unshift(log);
      return { success: true };
    } else {
      const log: EmailLogEntry = { id: entryId, to, subject, message: plainMessage, status: 'simulated', timestamp };
      notificationLogs.unshift(log);
      return { success: true };
    }
  } catch (err: any) {
    const log: EmailLogEntry = { id: entryId, to, subject, message: plainMessage, status: 'failed', timestamp, error: err.message };
    notificationLogs.unshift(log);
    return { success: false, error: err.message };
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // API Routes for Gmail Notifications & Activity Tracking
  app.post('/api/notifications/send', async (req, res) => {
    try {
      const { subject, message, portal, eventType } = req.body;
      const targetEmail = ADMIN_EMAIL;

      const htmlContent = `
        <div style="font-family: Arial, sans-serif; background-color: #050505; color: #ffffff; padding: 30px; border-radius: 16px; border: 1px solid #d97706;">
          <div style="text-align: center; margin-bottom: 25px;">
            <h2 style="color: #fbbf24; letter-spacing: 2px; margin: 0;">PROJECT TAGDEED</h2>
            <p style="color: #10b981; font-size: 13px; font-weight: bold; text-transform: uppercase; margin-top: 5px;">Official Real-Time Gmail Notification</p>
          </div>
          <div style="background: #111827; padding: 20px; border-radius: 12px; border: 1px solid #1f2937; margin-bottom: 20px;">
            <p style="margin: 6px 0;"><strong>Event Type:</strong> <span style="color: #38bdf8;">${eventType || 'Website Activity'}</span></p>
            <p style="margin: 6px 0;"><strong>Portal / Page:</strong> <span style="color: #34d399;">${portal || 'General Website'}</span></p>
            <p style="margin: 6px 0;"><strong>Timestamp:</strong> <span style="color: #fbbf24;">${new Date().toISOString().replace('T', ' ').substring(0, 19)} (UTC)</span></p>
          </div>
          <div style="background: #0f172a; padding: 20px; border-radius: 12px; border: 1px solid #334155; color: #e2e8f0; white-space: pre-line; font-size: 14px; line-height: 1.6;">
            ${message}
          </div>
          <p style="text-align: center; color: #64748b; font-size: 10px; margin-top: 30px;">© 2027 PROJECT TAGDEED. Secure Gmail Notification Service for ${targetEmail}.</p>
        </div>
      `;

      const result = await sendRealEmail(targetEmail, subject || '[PROJECT TAGDEED Alert] Website Activity', htmlContent, message);
      res.json({ success: result.success, error: result.error, target: targetEmail });
    } catch (e: any) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  app.get('/api/notifications/logs', (req, res) => {
    res.json({ success: true, logs: notificationLogs.slice(0, 50) });
  });

  app.post('/api/notifications/track', async (req, res) => {
    const { activityName, details, portalName } = req.body;
    const subject = `[Activity Alert] ${activityName} - ${portalName || 'PROJECT TAGDEED'}`;
    const message = `Activity Details:\n- Action: ${activityName}\n- Portal: ${portalName || 'General'}\n- Details: ${details}\n- Admin Recipient: ${ADMIN_EMAIL}`;
    
    const result = await sendRealEmail(ADMIN_EMAIL, subject, `<p>${message}</p>`, message);
    res.json(result);
  });

  // Server-Side Gemini AI Endpoints
  app.post('/api/gemini/generate', async (req, res) => {
    try {
      const { prompt, contents, model, systemInstruction, responseFormat } = req.body;
      const selectedModel = model || 'gemini-3.5-flash-lite';
      const inputData = contents || prompt;

      const interaction = await ai.interactions.create({
        model: selectedModel,
        input: inputData,
        system_instruction: systemInstruction,
        response_format: responseFormat,
        store: false
      });

      res.json({ success: true, text: interaction.output_text || '' });
    } catch (err: any) {
      console.error('[Gemini Generate Server Error]', err);
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/gemini/chat', async (req, res) => {
    try {
      const { message, history, model, systemInstruction } = req.body;
      const selectedModel = model || 'gemini-3.5-flash-lite';

      const inputBlocks: any[] = [];
      if (Array.isArray(history)) {
        for (const h of history) {
          const textVal = h.content || (h.parts && h.parts[0]?.text) || '';
          if (h.role === 'user') {
            inputBlocks.push({ type: 'user_input', content: [{ type: 'text', text: textVal }] });
          } else if (h.role === 'model') {
            inputBlocks.push({ type: 'model_output', content: [{ type: 'text', text: textVal }] });
          }
        }
      }
      inputBlocks.push({ type: 'user_input', content: [{ type: 'text', text: message }] });

      const interaction = await ai.interactions.create({
        model: selectedModel,
        input: inputBlocks,
        system_instruction: systemInstruction,
        store: false
      });

      res.json({ success: true, text: interaction.output_text || '' });
    } catch (err: any) {
      console.error('[Gemini Chat Server Error]', err);
      res.status(500).json({ success: false, error: err.message });
    }
  });

  const distPath = path.resolve(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production';

  if (isProd && fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) {
        return next();
      }
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  } else {
    // Create Vite server in middleware mode
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: [
          'projecttagdeed.ai.studio',
          '.projecttagdeed.ai.studio',
          '.ai.studio',
          '.run.app',
          'localhost',
          '127.0.0.1',
        ],
      },
      appType: 'spa'
    });

    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
