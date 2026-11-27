import { NextResponse } from "next/server";

type EnquiryBody = Record<string, unknown>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Enquiry intake.
 *
 * Validates the submission server-side, then forwards it to
 * `ENQUIRY_WEBHOOK_URL` when configured (a form endpoint, CRM webhook or
 * automation). No destination is shipped with the site, and nothing is stored
 * on the server — the response tells the client whether delivery is configured
 * so the UI can be honest about it.
 */
export async function POST(request: Request) {
  let body: EnquiryBody;
  try {
    body = (await request.json()) as EnquiryBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  // Honeypot: silently accept without forwarding.
  if (asString(body.website)) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const errors: Record<string, string> = {};
  const name = asString(body.name);
  const business = asString(body.business);
  const businessType = asString(body.businessType);
  const phone = asString(body.phone);
  const email = asString(body.email);
  const cityPin = asString(body.cityPin);
  const product = asString(body.product);
  const quantity = asString(body.quantity);
  const details = asString(body.details);
  const consent = body.consent === true;

  if (name.length < 2) errors.name = "Enter your full name.";
  if (business.length < 2) errors.business = "Enter your business name.";
  if (!businessType) errors.businessType = "Select a business type.";
  if (phone.replace(/\D/g, "").length < 10)
    errors.phone = "Enter a valid phone number.";
  if (!emailPattern.test(email)) errors.email = "Enter a valid email address.";
  if (cityPin.length < 2) errors.cityPin = "Enter your city or PIN code.";
  if (!product) errors.product = "Select a product category.";
  if (!quantity) errors.quantity = "Select an approximate quantity.";
  if (!consent)
    errors.consent = "Consent is required before we can process the enquiry.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, errors, error: "Please correct the highlighted fields." },
      { status: 422 },
    );
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;

  if (!webhook) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "vasperenergy.com",
        receivedAt: new Date().toISOString(),
        name,
        business,
        businessType,
        phone,
        email,
        cityPin,
        product,
        quantity,
        details,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not deliver your enquiry right now. Please try again in a moment.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not deliver your enquiry right now. Please try again in a moment.",
      },
      { status: 502 },
    );
  }
}
