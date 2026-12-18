import path from "node:path";
import { access } from "node:fs/promises";
import { processAudioJob } from "./process-audio-job";

async function testProcessAudioJob() {
  const inputPath = path.resolve(
    process.cwd(),
    "var/audio-processing/test/original.mp3",
  );

  const outputPath = path.resolve(
    process.cwd(),
    "var/audio-processing/test/processed-preview.mp3",
  );

  try {
    const result = await processAudioJob({
      inputPath,
      outputPath,
      previewStartSeconds: 0,
      previewDurationSeconds: 15,
    });

    console.log("Audio processing job finished!");
    console.log("Job ID:", result.id);
    console.log("Final status:", result.status);
    console.log("Output:", result.outputPath);

    await access(outputPath);
    console.log("Preview file exists!");
  } catch (error) {
    console.error("Audio processing job failed:", error);
  }
}

testProcessAudioJob();
