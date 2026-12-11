"use client";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState, type FormEvent } from "react";

type Status = "idle" | "uploading" | "success" | "error";

export function ResumeUploadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("uploading");
    setMessage("");

    let response: Response;
    try {
      response = await fetch("/api/resume", {
        method: "POST",
        body: new FormData(form),
      });
    } catch {
      setStatus("error");
      setMessage("Upload failed. Check your connection and try again.");
      return;
    }

    const payload = (await response.json().catch(() => null)) as {
      error?: string;
      ok?: boolean;
    } | null;

    if (!response.ok) {
      setStatus("error");
      setMessage(payload?.error ?? "Upload failed.");
      return;
    }

    setStatus("success");
    setMessage("Resume updated. The site link now serves this file.");
    toast.success("Resume uploaded successfully.", {
      position: "bottom-right",
    });
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" autoComplete="off">
      <label className="flex flex-col gap-2 text-sm font-medium">
        Resume PDF
        <input
          name="file"
          type="file"
          accept="application/pdf,.pdf"
          required
          className="h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-base font-normal file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1 file:text-sm file:font-medium"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium">
        Credential
        <input
          name="credential"
          type="password"
          required
          autoComplete="off"
          className="h-12 w-full rounded-md border border-input bg-background px-3 text-base font-normal"
        />
      </label>
      <Button
        type="submit"
        size="lg"
        className="h-12 w-full text-base"
        disabled={status === "uploading"}
      >
        {status === "uploading" ? "Uploading…" : "Upload resume"}
      </Button>
      {message ? (
        <p
          role="status"
          className={
            status === "error"
              ? "text-sm text-destructive"
              : "text-sm text-muted-foreground"
          }
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
