import "server-only";

import { randomUUID } from "node:crypto";
import path from "node:path";
import { mkdir, readFile, writeFile } from "node:fs/promises";

import type { AudioProcessingJob } from "./types";

const JOBS_DIRECTORY = path.resolve(process.cwd(), "var/audio-processing/jobs");

type CreateAudioProcessingJobInput = {
  inputPath: string;
  outputPath: string;
  previewStartSeconds: number;
  previewDurationSeconds: number;
};

type UpdateAudioProcessingJobInput = Partial<
  Pick<AudioProcessingJob, "status" | "startedAt" | "completedAt" | "error">
>;

function getJobFilePath(jobId: string) {
  return path.join(JOBS_DIRECTORY, jobId, "job.json");
}

export async function createAudioProcessingJob(
  input: CreateAudioProcessingJobInput,
): Promise<AudioProcessingJob> {
  const now = new Date().toISOString();

  const job: AudioProcessingJob = {
    id: randomUUID(),
    status: "PENDING",

    inputPath: input.inputPath,
    outputPath: input.outputPath,

    previewStartSeconds: input.previewStartSeconds,
    previewDurationSeconds: input.previewDurationSeconds,

    createdAt: now,
    startedAt: null,
    completedAt: null,

    error: null,
  };

  const jobDirectory = path.join(JOBS_DIRECTORY, job.id);

  await mkdir(jobDirectory, { recursive: true });

  await writeFile(
    getJobFilePath(job.id),
    JSON.stringify(job, null, 2),
    "utf-8",
  );

  return job;
}

export async function getAudioProcessingJob(
  jobId: string,
): Promise<AudioProcessingJob> {
  const filePath = getJobFilePath(jobId);
  const fileContent = await readFile(filePath, "utf-8");

  return JSON.parse(fileContent) as AudioProcessingJob;
}

export async function updateAudioProcessingJob(
  jobId: string,
  updates: UpdateAudioProcessingJobInput,
): Promise<AudioProcessingJob> {
  const job = await getAudioProcessingJob(jobId);

  const updatedJob: AudioProcessingJob = {
    ...job,
    ...updates,
  };

  await writeFile(
    getJobFilePath(jobId),
    JSON.stringify(updatedJob, null, 2),
    "utf-8",
  );

  return updatedJob;
}
