import express from 'express';
import cors from 'cors';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  cors({
    origin: process.env.ALLOWED_ORIGIN || '*',
    methods: ['GET', 'POST'],
  })
);
app.use(express.json({ limit: '16kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'portfolio-contact-api' });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (botToken && chatId) {
    try {
      const text = [
        'New Portfolio Inquiry',
        `From: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Message: ${message.trim()}`,
      ].join('\n');

      const tgRes = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: chatId, text }),
        }
      );

      if (!tgRes.ok) {
        throw new Error(`Telegram API returned ${tgRes.status}`);
      }
    } catch (err) {
      console.error('Telegram forward failed:', err.message);
      return res.status(502).json({ error: 'Notification delivery failed.' });
    }
  } else {
    console.log('[Contact Submission]', { name, email, message });
  }

  return res.status(200).json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Contact API listening on http://localhost:${PORT}`);
});
