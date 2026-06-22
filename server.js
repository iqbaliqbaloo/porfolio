require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

/* ── Resume download ── */
app.get('/resume', (req, res) => {
  const filePath = path.join(__dirname, 'resume.pdf');
  res.download(filePath, 'Muhammad_Iqbal_Resume.pdf', (err) => {
    if (err && !res.headersSent) {
      res.status(404).type('html').send(`
        <body style="margin:0;background:#0a0a0a;color:#f5f5f5;font-family:sans-serif;
          display:flex;align-items:center;justify-content:center;height:100vh;text-align:center">
          <div>
            <h2 style="color:#00d4ff">Resume coming soon</h2>
            <p style="color:#8a8a8a">Drop resume.pdf into the project folder.</p>
          </div>
        </body>
      `);
    }
  });
});

/* ── Contact form ── */
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message)
    return res.status(400).json({ error: 'All fields are required.' });
  if (!/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ error: 'Invalid email address.' });

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <div style="font-family:sans-serif;max-width:540px;margin:0 auto;">
          <h2 style="color:#00d4ff;">New portfolio message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <hr style="border:1px solid #1f1f1f;"/>
          <p style="white-space:pre-wrap;">${message}</p>
        </div>
      `,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error('[contact]', err.message);
    res.status(500).json({ error: 'Failed to send message.' });
  }
});

/* ── SPA fallback ── */
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Portfolio → http://localhost:${PORT}`);
});
