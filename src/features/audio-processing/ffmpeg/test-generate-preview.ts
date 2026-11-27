import path from "node:path";
import { access } from "node:fs/promises";
import { generateAudioPreview } from "./generate-preview";

async function testPreviewGeneration() {
  const inputPath = path.resolve(
    process.cwd(),
    "var/audio-processing/test/original.mp3",
  );

  const outputPath = path.resolve(
    process.cwd(),
    "var/audio-processing/test/preview.mp3",
  );

  try {
    await access(inputPath);

    const result = await generateAudioPreview({
      inputPath,
      outputPath,
      startSeconds: 0,
      durationSeconds: 30,
    });

    console.log("Preview generated successfully!");
    console.log(result);
  } catch (error) {
    console.error("Preview generation failed:", error);
  }
}

testPreviewGeneration();
