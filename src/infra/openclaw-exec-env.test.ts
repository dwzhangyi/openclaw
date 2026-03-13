import { describe, expect, it } from "vitest";
import {
  NO_DNA_ENV_VALUE,
  markOpenClawChildCommandEnv,
  ensureOpenClawExecMarkerOnProcess,
  OPENCLAW_CLI_ENV_VALUE,
} from "./openclaw-exec-env.js";

describe("markOpenClawChildCommandEnv", () => {
  it("adds child command markers", () => {
    expect(markOpenClawChildCommandEnv({ PATH: "/usr/bin" })).toEqual({
      NO_DNA: NO_DNA_ENV_VALUE,
      OPENCLAW_CLI: OPENCLAW_CLI_ENV_VALUE,
      PATH: "/usr/bin",
    });
  });
});

describe("ensureOpenClawExecMarkerOnProcess", () => {
  it("does not inject NO_DNA into the parent process marker", () => {
    const env: NodeJS.ProcessEnv = {};

    expect(ensureOpenClawExecMarkerOnProcess(env)).toBe(env);
    expect(env.OPENCLAW_CLI).toBe(OPENCLAW_CLI_ENV_VALUE);
    expect(env.NO_DNA).toBeUndefined();
  });
});
