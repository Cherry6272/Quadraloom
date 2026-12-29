import { NextResponse } from "next/server";
import { capabilities } from "@/data/capabilities";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  overview?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const company = (body.company ?? "").trim();
    const service = (body.service ?? "").trim();
    const overview = (body.overview ?? "").trim();

    const errors: Record<string, string> = {};

    if (name.length < 2) {
      errors.name = "Please enter your full name.";
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid business email address.";
    }
    if (company.length < 2) {
      errors.company = "Please enter your company or organization name.";
    }
    const validServices = new Set(capabilities.map((c) => c.title));
    if (!service || (!validServices.has(service) && service !== "General Transformation")) {
      errors.service = "Please select a service of interest.";
    }
    if (overview.length < 15) {
      errors.overview = "Please share at least 15 characters describing your project.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, errors, message: "Please correct the highlighted fields." },
        { status: 400 }
      );
    }

    const formattedSubject = `[QuadraLoom Enquiry] ${service} — ${company}`;
    const formattedBody = [
      `Name: ${name}`,
      `Business Email: ${email}`,
      `Company: ${company}`,
      `Service of Interest: ${service}`,
      "",
      "Project Overview:",
      overview,
    ].join("\n");

    return NextResponse.json({
      ok: true,
      mode: "mailto_handoff",
      subject: formattedSubject,
      body: formattedBody,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid enquiry payload." },
      { status: 400 }
    );
  }
}
