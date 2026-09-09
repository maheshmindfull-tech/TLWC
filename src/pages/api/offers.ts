import { sendFormEmail } from "../../lib/mail";
import { getLaserPackage } from "../../data/laser-landing";

export const prerender = false;

export async function POST({ request }: { request: Request }) {
  const form = await request.formData();
  const payload = Object.fromEntries(form.entries());
  const email = String(payload.email ?? "").trim();
  const packageId = String(payload.packageId ?? "").trim();
  const pkg = getLaserPackage(packageId);

  const result = await sendFormEmail({
    subject: pkg
      ? `TLWC laser offer: ${pkg.label}`
      : "TLWC laser offer claim",
    replyTo: email || undefined,
    fields: {
      ...payload,
      packageLabel: pkg?.label ?? packageId,
    },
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
