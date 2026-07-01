// Client-side form submission helper.
//
// Primary path: Web3Forms (https://web3forms.com) — a free service that
// accepts a direct POST from the browser, no backend required. Works on
// static hosting (Hostinger shared plans included).
//
// Get a free access key at https://web3forms.com and set it as
// NEXT_PUBLIC_WEB3FORMS_KEY in .env.local (see README.md / DEPLOY.md).
//
// Fallback path: if no key is configured, or Web3Forms is unreachable, the
// form posts to the bundled PHP scripts in /public (contact.php,
// admission.php, careers.php) — these work automatically once uploaded to
// any PHP-enabled Hostinger plan. See DEPLOY.md.

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

export type SubmitResult = { ok: boolean };

export async function submitForm(
  phpEndpoint: string,
  subject: string,
  fields: Record<string, string>
): Promise<SubmitResult> {
  if (WEB3FORMS_KEY) {
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          ...fields,
        }),
      });
      const data = await res.json();
      if (data.success) return { ok: true };
    } catch {
      // fall through to PHP fallback
    }
  }

  try {
    const body = new FormData();
    body.append("subject", subject);
    Object.entries(fields).forEach(([key, value]) => body.append(key, value));
    const res = await fetch(phpEndpoint, { method: "POST", body });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}
