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
exports.sendEnquiryMail = async (e) => {
  if (!transporter) return false;
  await transporter.sendMail({
    from: `"Sedulous website" <${process.env.SMTP_USER}>`,
    to: process.env.MAIL_TO || process.env.SMTP_USER,
    replyTo: e.email,
    subject: `New enquiry from ${e.name}${e.service ? ` — ${e.service}` : ""}`,
    html: `<h2>New website enquiry</h2>
      <p><b>Name:</b> ${escape(e.name)}<br/><b>Email:</b> ${escape(e.email)}<br/>
      <b>Phone:</b> ${escape(e.phone || "—")}<br/><b>Service:</b> ${escape(e.service || "Not sure yet")}</p>
      <p>${escape(e.message).replace(/\n/g, "<br/>")}</p>`,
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
