import { z } from "zod";

const WHATSAPP_TOKEN = process.env.WHATSAPP_SYSTEM_USER_TOKEN;
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const API_VERSION = process.env.WHATSAPP_API_VERSION || "v23.0";

const messageSchema = z.object({
  to: z.string().regex(/^\d+$/, "Phone number must contain only numbers (include country code, drop +)"),
  templateName: z.string().trim(),
  languageCode: z.string().default("en_US"),
  components: z.array(z.any()).optional(),
});

type SendTemplateMessageInput = z.infer<typeof messageSchema>;

/**
 * Sends a pre-approved Meta Cloud WhatsApp template notification message.
 */
export async function sendWhatsAppTemplateNotification({
  to,
  templateName,
  languageCode = "en_US",
  components = [],
}: SendTemplateMessageInput) {
  // Validate schema layout before dispatching network request
  messageSchema.parse({ to, templateName, languageCode, components });

  if (!WHATSAPP_TOKEN || !PHONE_NUMBER_ID) {
    throw new Error("Missing WhatsApp integration credentials in system environment.");
  }

  const endpoint = `https://graph.facebook.com/${API_VERSION}/${PHONE_NUMBER_ID}/messages`;

  const payload = {
    messaging_product: "whatsapp",
    to,
    type: "template",
    template: {
      name: templateName,
      language: {
        code: languageCode,
      },
      components: components.length > 0 ? components : undefined,
    },
  };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("[WhatsApp Integration Error Output]:", data);
      return { success: false, error: data.error?.message || "Failed to deliver payload" };
    }

    return { success: true, messageId: data.messages?.[0]?.id };
  } catch (error) {
    console.error("[WhatsApp System Network Exception]:", error);
    return { success: false, error: "Network transaction failed gracefully" };
  }
}
