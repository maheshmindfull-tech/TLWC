type FormMailInput = {
  subject: string;
  replyTo?: string;
  fields: Record<string, FormDataEntryValue>;
};

function asText(value: FormDataEntryValue | undefined): string {
  if (value == null) return "";
  return String(value).trim();
}

function formatBody(fields: Record<string, FormDataEntryValue>): string {
  return Object.entries(fields)
    .map(([key, value]) => `${key}: ${asText(value) || "—"}`)
    .join("\n");
}

async function readEnv(name: string): Promise<string | undefined> {
  const fromMeta = import.meta.env[name];
  if (typeof fromMeta === "string" && fromMeta) return fromMeta;

  try {
    const mod = await import("cloudflare:workers");
    const value = (mod.env as Record<string, unknown> | undefined)?.[name];
    if (typeof value === "string" && value) return value;
  } catch {
    // Local `astro dev` / non-Worker runtime
  }

  return undefined;
}

const DEFAULT_FROM = "info@notify.tlwccanada.ca";
const DEFAULT_TO = "info@tlwccanada.ca";

/**
 * Sends a form notification to RESEND_TO.
 * Requires RESEND_API_KEY. RESEND_FROM / RESEND_TO are plain env vars (wrangler `vars`).
 */
export async function sendFormEmail(
  input: FormMailInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const apiKey = await readEnv("RESEND_API_KEY");
  const from = (await readEnv("RESEND_FROM")) || DEFAULT_FROM;
  const to = (await readEnv("RESEND_TO")) || DEFAULT_TO;

  const text = formatBody(input.fields);
  const replyTo = input.replyTo ? asText(input.replyTo) : undefined;

  if (!apiKey) {
    console.info("[mail:no-key]", {
      to,
      subject: input.subject,
      replyTo,
      text,
    });
    if (import.meta.env.DEV) {
      return { ok: true };
    }
    return { ok: false, error: "Email delivery is not configured." };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: input.subject,
      ...(replyTo ? { reply_to: replyTo } : {}),
      text,
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    console.error("[mail:resend]", res.status, detail);
    return { ok: false, error: "Failed to send email." };
  }

  return { ok: true };
}
