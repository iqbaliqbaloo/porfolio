require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

/* ── File upload (admin only) ── */
const resumeStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, __dirname),
  filename: (req, file, cb) => cb(null, 'resume.pdf'),
});
const upload = multer({
  storage: resumeStorage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') return cb(null, true);
    cb(new Error('Only PDF files are allowed.'));
  },
  limits: { fileSize: 10 * 1024 * 1024 },
});

/* ── Admin key guard ── */
function adminOnly(req, res, next) {
  const key = req.query.key || '';
  const adminKey = process.env.ADMIN_KEY || '';
  if (!adminKey || key !== adminKey) {
    return res.status(401).type('html').send(`
      <!DOCTYPE html><html><head><title>401</title>
      <style>body{margin:0;background:#0a0a0a;color:#f5f5f5;font-family:sans-serif;
      display:flex;align-items:center;justify-content:center;height:100vh;}
      h2{color:#ef4444;}p{color:#8a8a8a;}</style></head>
      <body><div style="text-align:center"><h2>401 Unauthorized</h2>
      <p>Wrong or missing admin key.</p></div></body></html>
    `);
  }
  next();
}

/* ── Admin upload page (GET) ── */
app.get('/admin', adminOnly, (req, res) => {
  const key = encodeURIComponent(req.query.key);
  const hasResume = fs.existsSync(path.join(__dirname, 'resume.pdf'));
  const ok  = req.query.ok  ? '<div class="msg ok">Resume uploaded successfully — download link is now live.</div>' : '';
  const err = req.query.err ? `<div class="msg err">${req.query.err}</div>` : '';

  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Admin — Resume Upload</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;background:#0a0a0a;color:#f5f5f5;font-family:'Inter',system-ui,sans-serif;
    display:flex;min-height:100vh;align-items:center;justify-content:center;padding:20px}
  .card{background:#111111;border:1px solid #1f1f1f;border-radius:16px;padding:40px;
    max-width:460px;width:100%}
  .logo{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;
    border-radius:10px;background:linear-gradient(135deg,#00d4ff,#7c3aed);
    color:#000;font-weight:800;font-size:.9rem;margin-bottom:20px}
  h1{margin:0 0 6px;font-size:1.4rem;font-weight:700}
  .sub{margin:0 0 28px;color:#8a8a8a;font-size:.875rem;line-height:1.5}
  label{display:block;font-size:.7rem;text-transform:uppercase;letter-spacing:.1em;
    color:#8a8a8a;margin-bottom:8px;font-family:monospace}
  .dropzone{position:relative;border:2px dashed #1f1f1f;border-radius:10px;
    padding:32px 20px;text-align:center;cursor:pointer;transition:border-color .2s}
  .dropzone:hover{border-color:rgba(0,212,255,.5)}
  .dropzone input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%}
  .dropzone .icon{font-size:2rem;margin-bottom:8px}
  .dropzone .hint{color:#8a8a8a;font-size:.8rem}
  .dropzone .fname{margin-top:8px;color:#00d4ff;font-size:.8rem;font-family:monospace;min-height:18px}
  button{margin-top:20px;width:100%;padding:14px;
    background:linear-gradient(135deg,#00d4ff 0%,#7c3aed 100%);
    color:#000;font-weight:700;font-size:.9rem;border:none;border-radius:10px;
    cursor:pointer;transition:opacity .2s}
  button:hover{opacity:.88}
  button:disabled{opacity:.5;cursor:not-allowed}
  .divider{margin:28px 0;border:none;border-top:1px solid #1f1f1f}
  .current{display:flex;align-items:center;gap:10px;font-size:.8rem;color:#8a8a8a}
  .dot{width:8px;height:8px;border-radius:50%;background:#34d399;flex-shrink:0}
  .dot.missing{background:#ef4444}
  .msg{margin-top:18px;padding:12px 14px;border-radius:8px;font-size:.8rem;line-height:1.5}
  .ok{background:rgba(52,211,153,.08);border:1px solid rgba(52,211,153,.25);color:#34d399}
  .err{background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.25);color:#ef4444}
</style>
</head>
<body>
<div class="card">
  <div class="logo">MI</div>
  <h1>Upload Resume</h1>
  <p class="sub">Only you can see this page. Visitors only get a download button — they cannot upload or change anything.</p>

  <form method="POST" action="/admin/upload?key=${key}" enctype="multipart/form-data" id="form">
    <label>Select PDF</label>
    <div class="dropzone" onclick="document.getElementById('file').click()">
      <input type="file" id="file" name="resume" accept="application/pdf" required
             onchange="document.getElementById('fname').textContent = this.files[0]?.name || ''"/>
      <div class="icon">📄</div>
      <div class="hint">Click to browse or drag &amp; drop your PDF here</div>
      <div class="fname" id="fname"></div>
    </div>
    <button type="submit" id="btn">Upload &amp; Replace Resume</button>
  </form>

  <hr class="divider"/>
  <div class="current">
    <span class="dot ${hasResume ? '' : 'missing'}"></span>
    <span>${hasResume ? 'resume.pdf is live — visitors can download it now.' : 'No resume.pdf found yet — upload one above.'}</span>
  </div>
  ${ok}${err}
</div>
<script>
  document.getElementById('form').onsubmit = () => {
    const btn = document.getElementById('btn');
    btn.disabled = true;
    btn.textContent = 'Uploading…';
  };
</script>
</body>
</html>`);
});

/* ── Admin upload handler (POST) ── */
app.post('/admin/upload', adminOnly, (req, res) => {
  const key = encodeURIComponent(req.query.key);
  upload.single('resume')(req, res, (err) => {
    if (err) {
      return res.redirect(`/admin?key=${key}&err=${encodeURIComponent(err.message)}`);
    }
    if (!req.file) {
      return res.redirect(`/admin?key=${key}&err=No+file+received`);
    }
    console.log('[admin] resume.pdf replaced:', req.file.originalname);
    res.redirect(`/admin?key=${key}&ok=1`);
  });
});

/* ── Public resume download ── */
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.get('/resume', (req, res) => {
  const filePath = path.join(__dirname, 'resume.pdf');
  res.download(filePath, 'Muhammad_Iqbal_Resume.pdf', (err) => {
    if (err && !res.headersSent) {
      res.status(404).type('html').send(`
        <body style="margin:0;background:#0a0a0a;color:#f5f5f5;font-family:sans-serif;
          display:flex;align-items:center;justify-content:center;height:100vh;text-align:center">
          <div>
            <h2 style="color:#00d4ff">Resume coming soon</h2>
            <p style="color:#8a8a8a">The PDF hasn't been uploaded yet.</p>
          </div>
        </body>
      `);
    }
  });
});

/* ── Contact form ── */
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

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
  console.log(`\n  Portfolio  →  http://localhost:${PORT}`);
  console.log(`  Admin      →  http://localhost:${PORT}/admin?key=YOUR_ADMIN_KEY\n`);
});
