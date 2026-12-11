import { timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { get, put } from "@vercel/blob";

export const RESUME_BLOB_PATH = "resume.pdf";

/** Stay under the 4.5 MB Vercel Function request body limit. */
export const MAX_RESUME_BYTES = 4 * 1024 * 1024;

const STATIC_RESUME_PATH = path.join(process.cwd(), "public", "resume.pdf");

export function resumeUploadConfigured(): boolean {
  return Boolean(process.env.RESUME_UPLOAD_SECRET);
}

export function resumeCredentialMatches(
  provided: FormDataEntryValue | null,
): boolean {
  const expected = process.env.RESUME_UPLOAD_SECRET;
  if (!expected || typeof provided !== "string" || provided.length === 0) {
    return false;
  }

  const given = Buffer.from(provided);
  const want = Buffer.from(expected);
  if (given.length !== want.length) return false;
  return timingSafeEqual(given, want);
}

export function isPdf(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 5 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  );
}

export async function saveResume(bytes: Uint8Array): Promise<void> {
  await put(RESUME_BLOB_PATH, Buffer.from(bytes), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/pdf",
    cacheControlMaxAge: 60,
  });
}

export async function openResume(): Promise<Response> {
  try {
    const stored = await get(RESUME_BLOB_PATH, {
      access: "private",
      useCache: true,
    });
    if (stored?.statusCode === 200 && stored.stream) {
      return pdfResponse(stored.stream, stored.blob.size);
    }
  } catch (error) {
    console.error(
      "Resume blob read failed; serving the static file.",
      error instanceof Error ? error.message : "unknown error",
    );
  }

  const file = await readFile(STATIC_RESUME_PATH);
  return pdfResponse(file, file.byteLength);
}

function pdfResponse(body: BodyInit, size: number): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="resume.pdf"',
      "Content-Length": String(size),
      "Cache-Control": "public, max-age=60",
    },
  });
}
