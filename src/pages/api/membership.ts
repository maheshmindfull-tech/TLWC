import { sendFormEmail } from "../../lib/mail";

export const prerender = false;

export async function POST({ request }: { request: Request }) {
  const form = await request.formData();
  const payload = Object.fromEntries(form.entries());
  const email = String(payload.email ?? "").trim();

  const result = await sendFormEmail({
    subject: "TLWC membership interest",
    replyTo: email || undefined,
    fields: payload,
  });

  if (!result.ok) {
    return new Response(JSON.stringify({ ok: false, error: result.error }), {
      status: 503,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
