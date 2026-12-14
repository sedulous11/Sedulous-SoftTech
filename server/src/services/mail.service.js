const nodemailer = require("nodemailer");

let transporter = null;
if (process.env.SMTP_HOST) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE !== "false",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

const escape = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/* Emails the enquiry to the team. Skipped (returns false) when SMTP isn't configured. */
exports.sendEnquiryMail = async (e, file) => {
  if (!transporter) return false;
  const row = (k, v) => `<b>${k}:</b> ${escape(v || "—")}<br/>`;
  await transporter.sendMail({
    from: `"Sedulous website" <${process.env.SMTP_USER}>`,
    to: process.env.MAIL_TO || process.env.SMTP_USER,
    replyTo: e.email,
    subject: `New project enquiry from ${e.name}${e.company ? ` (${e.company})` : ""}${e.service ? ` — ${e.service}` : ""}`,
    html: `<h2>New project enquiry</h2>
      <p>${row("Name", e.name)}${row("Email", e.email)}${row("Phone", e.phone)}${row("Company", e.company)}
      ${row("Service", e.service || "Not sure yet")}${row("Budget", e.budget)}${row("Timeline", e.timeline)}</p>
      <p>${escape(e.message).replace(/\n/g, "<br/>")}</p>
      ${file ? `<p><i>Attached: ${escape(file.name)}</i></p>` : ""}`,
    attachments: file ? [{ filename: file.name, content: file.data, contentType: file.type }] : [],
  });
  return true;
};

/* Lets the team know about a new newsletter subscriber */
exports.sendSubscriberMail = async (email) => {
  if (!transporter) return false;
  await transporter.sendMail({
    from: `"Sedulous website" <${process.env.SMTP_USER}>`,
    to: process.env.MAIL_TO || process.env.SMTP_USER,
    subject: `New newsletter subscriber: ${email}`,
    html: `<p><b>${escape(email)}</b> subscribed to the newsletter from the website.</p>`,
  });
  return true;
};

/* Emails a job application to HR with the resume attached */
exports.sendApplicationMail = async (a, resume) => {
  if (!transporter) return false;
  await transporter.sendMail({
    from: `"Sedulous careers" <${process.env.SMTP_USER}>`,
    to: process.env.CAREERS_MAIL_TO || process.env.MAIL_TO || process.env.SMTP_USER,
    replyTo: a.email,
    subject: `Job application: ${a.role || "General"} — ${a.name}`,
    html: `<h2>New job application</h2>
      <p><b>Name:</b> ${escape(a.name)}<br/><b>Email:</b> ${escape(a.email)}<br/>
      <b>Phone:</b> ${escape(a.phone || "—")}<br/><b>Role:</b> ${escape(a.role || "General application")}<br/>
      <b>Link:</b> ${escape(a.link || "—")}</p>
      <p>${escape(a.message || "").replace(/\n/g, "<br/>")}</p>`,
    attachments: [{ filename: resume.name, content: resume.data, contentType: resume.type }],
  });
  return true;
};
