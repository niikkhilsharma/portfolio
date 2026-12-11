import { NextResponse } from "next/server";
import {
  isPdf,
  MAX_RESUME_BYTES,
  openResume,
  resumeCredentialMatches,
  resumeUploadConfigured,
  saveResume,
} from "@/lib/resume-storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return openResume();
}

export async function POST(request: Request) {
  if (!resumeUploadConfigured()) {
    return json({ error: "Resume upload is not configured." }, 503);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "Upload the resume as a form file." }, 400);
  }

  if (!resumeCredentialMatches(form.get("credential"))) {
    return json({ error: "Credential does not match." }, 401);
  }

  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return json({ error: "Choose a resume PDF." }, 400);
  }
  if (file.size > MAX_RESUME_BYTES) {
    return json({ error: "Resume must be 4 MB or smaller." }, 413);
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!isPdf(bytes)) {
    return json({ error: "Resume must be a PDF." }, 400);
  }

  try {
    await saveResume(bytes);
  } catch (error) {
    console.error(
      "Resume upload failed.",
      error instanceof Error ? error.message : "unknown error",
    );
    return json({ error: "Could not store the resume." }, 502);
  }

  return json({ ok: true }, 200);
}

function json(body: { ok: true } | { error: string }, status: number) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}
