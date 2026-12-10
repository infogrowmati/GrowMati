"use server"

import { z } from "zod";
import { pool } from "@/lib/db";

const inquirySchema = z
  .object({
    kind: z.enum(["assessment", "waitlist", "newsletter", "contact"]),
    full_name: z.string().trim().max(120).optional(),
    email: z.string().trim().email().max(255),
    phone: z.string().trim().max(60).optional(),
    location: z.string().trim().max(255).optional(),
    crop: z.string().trim().max(100).optional(),
    area: z.number().positive().max(100000000).optional(),
    area_unit: z.enum(["acres", "hectares"]).optional(),
    tree_age: z.string().trim().max(100).optional(),
    floor_management: z.string().trim().max(150).optional(),
    irrigation: z.string().trim().max(100).optional(),
    pruning_waste: z.string().trim().max(150).optional(),
    carbon_program: z.string().trim().max(100).optional(),
    challenge: z.string().trim().max(1000).optional(),
    message: z.string().trim().max(2000).optional(),
    source_url: z.string().trim().max(2048).optional(),
    consent: z.boolean().refine((value) => value, "Consent is required"),
    website: z.string().max(0).default(""),
  })
  .superRefine((data, ctx) => {
    if (data.kind === "assessment") {
      for (const key of [
        "full_name",
        "phone",
        "location",
        "crop",
        "area",
        "tree_age",
        "floor_management",
        "irrigation",
        "pruning_waste",
        "carbon_program",
        "challenge",
      ] as const) {
        if (!data[key])
          ctx.addIssue({ code: "custom", path: [key], message: "Required" });
      }
    }
  });

type SubmitInquiryInput = {
  data: z.input<typeof inquirySchema>;
};

export async function submitInquiry({ data }: SubmitInquiryInput) {
  // Parse validation layers safely on server
  const parsedData = inquirySchema.parse(data);
  const { website: _website, ...values } = parsedData;
  
  // Return early if honeypot was triggered
  if (_website) return { success: true, duplicate: false };

  // Email delivery is the primary submission destination. A database outage
  // should never prevent the enquiry from reaching Growmati's inbox.
  try {
    const { sendInquiryEmail } = await import("@/integrations/gmail/client.server");
    await sendInquiryEmail(values);
  } catch (error) {
    console.error("[Inquiry email notification error]", error);
    throw new Error("We could not email your enquiry. Please contact info.growmati@gmail.com directly.");
  }

  const queryText = `
    INSERT INTO site_inquiries (
      kind, email, consent, full_name, phone, location, crop,
      area, area_unit, tree_age, floor_management, irrigation,
      pruning_waste, carbon_program, challenge, message
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16
    )
  `;
  const queryValues = [
    values.kind, values.email, values.consent, values.full_name ?? null,
    values.phone ?? null, values.location ?? null, values.crop ?? null,
    values.area ?? null, values.area_unit ?? null, values.tree_age ?? null,
    values.floor_management ?? null, values.irrigation ?? null,
    values.pruning_waste ?? null, values.carbon_program ?? null,
    values.challenge ?? null, values.message ?? null,
  ];

  let duplicate = false;
  try {
    await pool.query(queryText, queryValues);
  } catch (error: unknown) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "23505" &&
      values.kind === "waitlist"
    ) {
      duplicate = true;
    } else {
      console.error("[Inquiry database backup error]", error);
    }
  }

  return { success: true, duplicate, notified: true };
}

const articleCommentSchema = z.object({
  slug: z.string().trim().min(1).max(120),
  name: z.string().trim().min(1).max(80),
  message: z.string().trim().min(1).max(1200),
  source_url: z.string().trim().max(2048).optional(),
  website: z.string().max(0).default(""),
});

export async function submitArticleComment(data: z.input<typeof articleCommentSchema>) {
  const parsed = articleCommentSchema.parse(data);
  if (parsed.website) return { success: true };

  try {
    const { sendInquiryEmail } = await import("@/integrations/gmail/client.server");
    await sendInquiryEmail({
      kind: "article comment",
      article: parsed.slug,
      name: parsed.name,
      message: parsed.message,
      source_url: parsed.source_url,
    });
    return { success: true };
  } catch (error) {
    console.error("[Article comment email error]", error);
    throw new Error("We could not send your comment. Please try again later.");
  }
}
