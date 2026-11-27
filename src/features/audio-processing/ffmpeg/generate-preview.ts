import "server-only";

import path from "node:path";
import { runFfmpeg } from "./ffmpeg-runner";

type GeneratePreviewOptions = {
  inputPath: string;
  outputPath: string;
  startSeconds: number;
  durationSeconds?: number;
};

export async function generateAudioPreview({
  inputPath,
  outputPath,
  startSeconds,
  durationSeconds = 30,
}: GeneratePreviewOptions) {
  if (startSeconds < 0 || !Number.isFinite(startSeconds)) {
    throw new Error("Preview start time must be a valid non-negative number.");
  }

  if (
    !Number.isFinite(durationSeconds) ||
    durationSeconds < 30 ||
    durationSeconds > 45
  ) {
    throw new Error("Preview duration must be between 30 and 45 seconds.");
  }

  if (!path.isAbsolute(inputPath) || !path.isAbsolute(outputPath)) {
    throw new Error("Input and output paths must be absolute paths.");
  }

  await runFfmpeg({
    args: [
      "-y",
      "-ss",
      String(startSeconds),
      "-i",
      inputPath,
      "-t",
      String(durationSeconds),
      "-vn",
      "-codec:a",
      "libmp3lame",
      "-b:a",
      "192k",
      outputPath,
    ],
  });

  return {
    outputPath,
    startSeconds,
    durationSeconds,
    format: "mp3",
  };
}
