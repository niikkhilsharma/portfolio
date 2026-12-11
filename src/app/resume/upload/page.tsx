import type { Metadata } from "next";
import { ResumeUploadForm } from "@/components/resume-upload-form";

export const metadata: Metadata = {
  title: "Upload resume",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function ResumeUploadPage() {
  return (
    <main className="flex flex-col gap-6 pt-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Upload resume</h1>
        <p className="text-sm text-muted-foreground text-balance">
          Choose a PDF and enter the upload credential. This replaces the
          resume the site serves.
        </p>
      </div>
      <ResumeUploadForm />
    </main>
  );
}
