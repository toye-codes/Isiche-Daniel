export type AudioProcessingJobStatus =
  | "PENDING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED";

export type AudioProcessingJob = {
  id: string;
  status: AudioProcessingJobStatus;

  inputPath: string;
  outputPath: string;

  previewStartSeconds: number;
  previewDurationSeconds: number;

  createdAt: string;
  startedAt: string | null;
  completedAt: string | null;

  error: string | null;
};
