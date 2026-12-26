"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  KeyRound,
  ShieldCheck,
} from "lucide-react";

import { ActionLink } from "@/components/ui/ActionLink";
import { Chip } from "@/components/ui/Chip";
import type { ProjectDto } from "@/lib/queries";

/**
 * Demo access block on a project case study.
 *
 * Deployed projects with shared demo credentials (`demoAccess: "AVAILABLE"`)
 * show the email + password with one-tap copy and an open-demo link. Every
 * other project shows the red "request a demo" notice that routes the visitor
 * to the contact page and its channels.
 */

export interface ProjectDemoAccessProps {
  project: Pick<
    ProjectDto,
    | "title"
    | "liveUrl"
    | "demoAccess"
    | "demoRole"
    | "demoEmail"
    | "demoPassword"
    | "demoNote"
  >;
  /** Labels of the channels configured on the contact page (WhatsApp, email, …). */
  channelLabels?: string[];
}

const FALLBACK_CHANNELS = "WhatsApp, Messenger, email, phone, LinkedIn or GitHub";

function joinLabels(labels: string[]): string {
  const cleaned = labels.map((label) => label.trim()).filter((label) => label.length > 0);
  if (cleaned.length === 0) return FALLBACK_CHANNELS;
  if (cleaned.length === 1) return cleaned[0] as string;
  const head = cleaned.slice(0, -1).join(", ");
  const last = cleaned[cleaned.length - 1] ?? "";
  return `${head} or ${last}`;
}

export function ProjectDemoAccess({ project, channelLabels = [] }: ProjectDemoAccessProps) {
  const [copied, setCopied] = useState<"email" | "password" | null>(null);

  async function copy(value: string, key: "email" | "password") {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard can be blocked (non-secure context); the value stays visible.
    }
  }

  if (project.demoAccess === "AVAILABLE" && project.demoEmail && project.demoPassword) {
    const email = project.demoEmail;
    const password = project.demoPassword;

    return (
      <div className="glass hairline rounded-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="grid h-10 w-10 shrink-0 place-items-center rounded-control border border-line bg-panel text-teal"
            aria-hidden="true"
          >
            <KeyRound className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="label-mono">Live demo access</p>
            <h2 className="mt-1 font-display text-[15px] font-semibold text-ink">
              Try {project.title} with super-admin rights
            </h2>
          </div>
          {project.demoRole ? (
            <Chip tone="accent" icon={<ShieldCheck className="h-3.5 w-3.5" />}>
              {project.demoRole}
            </Chip>
          ) : null}
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-control border border-line bg-canvas-2/40 px-3 py-2">
            <div className="min-w-0">
              <p className="label-mono">Email</p>
              <p className="mt-0.5 break-all font-mono text-[13px] text-ink">{email}</p>
            </div>
            <button
              type="button"
              onClick={() => copy(email, "email")}
              className="pill px-3 py-1.5 text-[12px]"
              aria-label="Copy demo email"
            >
              {copied === "email" ? (
                <Check className="h-4 w-4 text-teal" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied === "email" ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-control border border-line bg-canvas-2/40 px-3 py-2">
            <div className="min-w-0">
              <p className="label-mono">Password</p>
              <p className="mt-0.5 break-all font-mono text-[13px] text-ink">{password}</p>
            </div>
            <button
              type="button"
              onClick={() => copy(password, "password")}
              className="pill px-3 py-1.5 text-[12px]"
              aria-label="Copy demo password"
            >
              {copied === "password" ? (
                <Check className="h-4 w-4 text-teal" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied === "password" ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        {project.demoNote ? (
          <p className="mt-3 text-[12.5px] leading-relaxed text-muted">{project.demoNote}</p>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            <ActionLink
              href={project.liveUrl}
              variant="primary"
              external
              icon={<ExternalLink className="h-4 w-4" />}
            >
              Open live demo
            </ActionLink>
          ) : null}
          <span className="text-[12px] text-faint">
            Sign in on the live demo with the credentials above.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="note"
      className="rounded-card border border-rose/50 bg-[color-mix(in_oklab,var(--c-rose)_9%,transparent)] p-4 sm:p-5"
    >
      <div className="flex items-start gap-3">
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-control border border-rose/40 bg-panel text-rose"
          aria-hidden="true"
        >
          <AlertTriangle className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="label-mono text-rose">Demo on request</p>
          <h2 className="mt-1 font-display text-[15px] font-semibold text-ink">
            {project.title} is not running as a public demo yet
          </h2>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
            There are no self-serve demo credentials for this project right now. Want a guided
            walkthrough? Request a demo from the contact page and reach me directly via{" "}
            {joinLabels(channelLabels)}.
          </p>
          <div className="mt-3">
            <ActionLink
              href="/contact"
              variant="primary"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Request a demo
            </ActionLink>
          </div>
        </div>
      </div>
    </div>
  );
}
