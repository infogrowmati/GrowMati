export async function sendInquiryEmail(values: Record<string, unknown>) {
  const { GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN, GMAIL_SENDER } = process.env;
  if (!GMAIL_CLIENT_ID || !GMAIL_CLIENT_SECRET || !GMAIL_REFRESH_TOKEN || !GMAIL_SENDER) {
    throw new Error("Gmail delivery is not configured. Set the Gmail OAuth environment variables.");
  }

  const to = process.env.GMAIL_NOTIFICATION_TO || "info.growmati@gmail.com";
  const { access_token: accessToken } = await refreshAccessToken(GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN);
  const kind = String(values.kind || "website");
  const senderName = String(values.full_name || values.name || values.email || "visitor");
  const subject = `Growmati ${kind} from ${senderName}`.replace(/[\r\n]+/g, " ");
  const body = [
    "New submission from the growmati website",
    "",
    ...Object.entries(values).map(([key, value]) => `${key.replaceAll("_", " ")}: ${formatValue(value)}`),
  ].join("\n");
  const email = typeof values.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
    ? values.email
    : undefined;
  const headers = [
    `To: ${to.replace(/[\r\n]+/g, "")}`,
    `From: ${GMAIL_SENDER.replace(/[\r\n]+/g, "")}`,
    ...(email ? [`Reply-To: ${email}`] : []),
    `Subject: =?UTF-8?B?${Buffer.from(subject).toString("base64")}?=`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    body,
  ];
  const raw = headers.join("\r\n");
  const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ raw: Buffer.from(raw).toString("base64url") }),
  });
  if (!response.ok) throw new Error(`Gmail API returned ${response.status}`);
  return { success: true as const };
}

function formatValue(value: unknown) {
  if (value == null || value === "") return "—";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") return String(value);
  return JSON.stringify(value);
}

async function refreshAccessToken(clientId: string, clientSecret: string, refreshToken: string) {
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, refresh_token: refreshToken, grant_type: "refresh_token" }),
  });
  const data = await response.json();
  if (!response.ok || !data.access_token) throw new Error("Could not refresh Gmail API access token");
  return data as { access_token: string };
}
