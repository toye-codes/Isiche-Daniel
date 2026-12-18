import path from "node:path";
import {
  createAudioProcessingJob,
  getAudioProcessingJob,
  updateAudioProcessingJob,
} from "./job-manager";

async function testJobManager() {
  const inputPath = path.resolve(
    process.cwd(),
    "var/audio-processing/test/original.mp3",
  );

  const outputPath = path.resolve(
    process.cwd(),
    "var/audio-processing/test/preview.mp3",
  );

  try {
    // Create a job
    const createdJob = await createAudioProcessingJob({
      inputPath,
      outputPath,
      previewStartSeconds: 0,
      previewDurationSeconds: 15,
    });

    console.log("Created job:", createdJob);

    // Retrieve the job
    const retrievedJob = await getAudioProcessingJob(createdJob.id);

    console.log("Retrieved job status:", retrievedJob.status);

    //  Update the job
    const updatedJob = await updateAudioProcessingJob(createdJob.id, {
      status: "PROCESSING",
      startedAt: new Date().toISOString(),
    });

    console.log("Updated job status:", updatedJob.status);
  } catch (error) {
    console.error("Job manager test failed:", error);
  }
}

testJobManager();
