import "server-only";

import { generateAudioPreview } from "./ffmpeg/generate-preview";
import {
  createAudioProcessingJob,
  updateAudioProcessingJob,
} from "./jobs/job-manager";

type ProcessAudioJobInput = {
  inputPath: string;
  outputPath: string;
  previewStartSeconds: number;
  previewDurationSeconds: number;
};

export async function processAudioJob(input: ProcessAudioJobInput) {
  //  Create the job
  const job = await createAudioProcessingJob(input);

  try {
    //  Mark the job as processing
    await updateAudioProcessingJob(job.id, {
      status: "PROCESSING",
      startedAt: new Date().toISOString(),
    });

    //  Generate the audio preview
    await generateAudioPreview({
      inputPath: job.inputPath,
      outputPath: job.outputPath,
      startSeconds: job.previewStartSeconds,
      durationSeconds: job.previewDurationSeconds,
    });

    //  Mark the job as completed
    const completedJob = await updateAudioProcessingJob(job.id, {
      status: "COMPLETED",
      completedAt: new Date().toISOString(),
    });

    return completedJob;
  } catch (error) {
    //  Mark the job as failed if anything goes wrong
    const errorMessage = error instanceof Error ? error.message : String(error);

    await updateAudioProcessingJob(job.id, {
      status: "FAILED",
      completedAt: new Date().toISOString(),
      error: errorMessage,
    });

    throw error;
  }
}
