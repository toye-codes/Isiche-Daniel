import "server-only";

import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync } from "node:fs";

type FfmpegResult = {
  exitCode: number;
  stdout: string;
  stderr: string;
};

type RunFfmpegOptions = {
  args: string[];
};

const require = createRequire(import.meta.url);

function getFfmpegPath(): string {
  const configuredPath = process.env.FFMPEG_PATH;

  const executable =
    configuredPath || (require("ffmpeg-static") as string | null);

  if (!executable || !existsSync(executable)) {
    throw new Error(
      `FFmpeg binary not found. Resolved path: ${executable ?? "none"}`,
    );
  }

  return executable;
}

export class FfmpegError extends Error {
  constructor(
    message: string,
    public readonly exitCode: number | null,
    public readonly signal: NodeJS.Signals | null,
    public readonly stderr: string,
  ) {
    super(message);
    this.name = "FfmpegError";
  }
}

export function runFfmpeg({ args }: RunFfmpegOptions): Promise<FfmpegResult> {
  return new Promise((resolve, reject) => {
    let executable: string;

    try {
      executable = getFfmpegPath();
    } catch (error) {
      reject(error);
      return;
    }

    const child = spawn(executable, ["-hide_banner", "-nostdin", ...args], {
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
    });

    let stdout = "";
    let stderr = "";
    let settled = false;

    const timeout = setTimeout(() => {
      child.kill("SIGKILL");

      if (!settled) {
        settled = true;
        reject(
          new FfmpegError(
            "FFmpeg exceeded the processing time limit.",
            null,
            "SIGKILL",
            stderr,
          ),
        );
      }
    }, 240_000);

    child.stdout.on("data", (chunk: Buffer) => {
      stdout += chunk.toString();
    });

    child.stderr.on("data", (chunk: Buffer) => {
      stderr += chunk.toString();
    });

    child.on("error", (error) => {
      clearTimeout(timeout);

      if (settled) return;
      settled = true;

      reject(
        new FfmpegError(
          `Unable to start FFmpeg: ${error.message}`,
          null,
          null,
          stderr,
        ),
      );
    });

    child.on("close", (exitCode, signal) => {
      clearTimeout(timeout);

      if (settled) return;
      settled = true;

      if (exitCode !== 0) {
        reject(
          new FfmpegError(
            `FFmpeg processing failed with exit code ${exitCode}.`,
            exitCode,
            signal,
            stderr,
          ),
        );
        return;
      }

      resolve({
        exitCode: exitCode ?? 0,
        stdout,
        stderr,
      });
    });
  });
}

export async function probeAudioDuration(inputPath: string): Promise<number> {
  const result = await runFfmpeg({
    args: ["-i", inputPath, "-t", "0.1", "-f", "null", "-"],
  });

  const match = result.stderr.match(
    /Duration:\s*(\d{2}):(\d{2}):(\d{2}(?:\.\d+)?)/,
  );

  if (!match) {
    throw new Error(
      "The uploaded file is not a supported, readable audio file.",
    );
  }

  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
}
