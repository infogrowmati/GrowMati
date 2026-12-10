import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

const WHATSAPP_VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;

// GET method handles Meta's structural initialization handshake verification
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === WHATSAPP_VERIFY_TOKEN) {
    return new Response(challenge, { status: 200 });
  }
  return NextResponse.json({ error: "Forbidden token validation error" }, { status: 403 });
}

// POST method catches texts and records them securely in the database
export async function POST(request: Request) {
  try {
    const payload = await request.json();

    // 1. Safe layout extracting block to isolate type paths and prevent name collisions
    const valueBlock = payload.entry?.[0]?.changes?.[0]?.value;
    
    // 2. Extract standard internal components safely
    const messageDetails = valueBlock?.messages?.[0];
    const contactDetails = valueBlock?.contacts?.[0];

    // If it's a status notification (sent/delivered receipts) instead of an inbound message, exit smoothly
    if (!messageDetails) {
      return NextResponse.json({ status: "ignored_status_receipt" }, { status: 200 });
    }

    const waId: string = messageDetails.from; // Explicitly type your incoming identities
    const profileName: string = contactDetails?.profile?.name || "WhatsApp User";
    const msgType: string = messageDetails.type;

    let incomingText = "";

    // Parse the payload depending on whether it's plain text or an interactive click event
    if (msgType === "text") {
      incomingText = messageDetails.text?.body || "";
    } else if (msgType === "interactive") {
      const interactiveType = messageDetails.interactive?.type;
      if (interactiveType === "button_reply") {
        incomingText = `[Clicked Button]: ${messageDetails.interactive?.button_reply?.title}`;
      } else if (interactiveType === "list_reply") {
        incomingText = `[Selected List Item]: ${messageDetails.interactive?.list_reply?.title}`;
      }
    } else {
      incomingText = `[Received media attachments or format: ${msgType}]`;
    }

    if (!incomingText) {
      return NextResponse.json({ received: true }, { status: 200 });
    }

    const logEntry = `[WhatsApp Chat — ${new Date().toLocaleDateString()}]: ${incomingText}`;
    
    // Extract last 10 digits to prevent false mismatches caused by country codes (+91, +1, etc.)
    const localizedPhoneMatch = waId.slice(-10);

    const updateQueryText = `
      UPDATE site_inquiries
      SET 
        message = CASE 
          WHEN message IS NULL OR message = '' THEN $1 
          ELSE CONCAT(message, '\n\n', $1) 
        END,
        full_name = COALESCE(full_name, $2)
      WHERE phone LIKE CONCAT('%', $3)
      RETURNING id;
    `;

    const result = await pool.query(updateQueryText, [logEntry, profileName, localizedPhoneMatch]);

    if (result.rowCount === 0) {
      const insertQueryText = `
        INSERT INTO site_inquiries (kind, email, phone, full_name, consent, message)
        VALUES ('contact', $1, $2, $3, true, $4);
      `;
      const fallbackEmailPlaceholder = `${waId}@whatsapp.placeholder`;
      await pool.query(insertQueryText, [fallbackEmailPlaceholder, waId, profileName, logEntry]);
    }

    return NextResponse.json({ success: true, processed: true }, { status: 200 });

  } catch (error: unknown) {
    console.error("[WhatsApp Webhook Error]:", error);
    return NextResponse.json({ error: "Internal operational loop crash" }, { status: 500 });
  }
}
