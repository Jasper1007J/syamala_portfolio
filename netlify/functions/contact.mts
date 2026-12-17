const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

export default async (request: Request) => {
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const form = await request.formData();
  if (String(form.get("website") || "").trim()) return json({ ok: true });

  const name = String(form.get("name") || "").trim();
  const email = String(form.get("email") || "").trim();
  const message = String(form.get("message") || "").trim();
  if (!name || !email || !message) return json({ error: "All fields are required" }, 400);

  const apiKey = Netlify.env.get("RESEND_API_KEY");
  const to = Netlify.env.get("CONTACT_TO_EMAIL");
  const from = Netlify.env.get("RESEND_FROM_EMAIL");
  if (!apiKey || !to || !from) return json({ error: "Email service is not configured" }, 503);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New portfolio enquiry from ${name}`,
      html: `<div style="font-family:Arial,sans-serif;color:#24000d;max-width:640px"><h1 style="color:#8f0029">New portfolio enquiry</h1><p><strong>Name</strong><br>${escapeHtml(name)}</p><p><strong>Email</strong><br>${escapeHtml(email)}</p><p><strong>Message</strong><br>${escapeHtml(message).replace(/\n/g, "<br>")}</p><hr><p style="color:#777">Syamala Tunuguntla portfolio</p></div>`,
    }),
  });
  if (!response.ok) return json({ error: "Email provider rejected the request" }, 502);
  return json({ ok: true });
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character] || character);
}
