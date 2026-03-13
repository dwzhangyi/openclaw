import type { CronJob } from "../types.js";

export const OUTPUT_HISTORY_MAX_ENTRIES = 5;
/** Max characters to keep from each end when truncating long outputs. */
export const OUTPUT_HISTORY_HEAD_TAIL_CHARS = 300;

/** Truncate output text keeping the first and last N characters. */
export function truncateOutputForHistory(text: string): string {
  const sep = " … ";
  const limit = OUTPUT_HISTORY_HEAD_TAIL_CHARS * 2;
  if (text.length <= limit) {
    return text;
  }
  const partLen = Math.floor((limit - sep.length) / 2);
  const head = text.slice(0, partLen);
  const tail = text.slice(-partLen);
  return `${head}${sep}${tail}`;
}

export function buildOutputHistoryBlock(job: CronJob): string | undefined {
  if (job.payload.kind !== "agentTurn" || !job.payload.outputHistory) {
    return undefined;
  }
  const outputs = job.state.recentOutputs;
  if (!outputs || outputs.length === 0) {
    return undefined;
  }

  const rawTz = job.schedule.kind === "cron" ? job.schedule.tz?.trim() : undefined;
  const lines = outputs.map((o) => {
    const date = new Date(o.timestamp);
    let formatted: string;
    try {
      formatted = rawTz
        ? date.toLocaleString("en-US", { timeZone: rawTz, dateStyle: "short", timeStyle: "short" })
        : date.toLocaleString("en-US", { dateStyle: "short", timeStyle: "short" });
    } catch {
      formatted = date.toLocaleString("en-US", { dateStyle: "short", timeStyle: "short" });
    }
    return `- ${formatted}: ${o.text}`;
  });

  return [
    "[Your previous outputs for this scheduled task — use them as context for your next response:]",
    ...lines,
  ].join("\n");
}
