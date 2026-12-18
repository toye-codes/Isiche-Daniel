export const MAX_AUDIO_BYTES = 50 * 1024 * 1024;
export const MAX_AUDIO_SECONDS = 10 * 60;
export const DEFAULT_PREVIEW_SECONDS = 15;

export function isAudioSizeAllowed(size: number) {
  return Number.isFinite(size) && size > 0 && size <= MAX_AUDIO_BYTES;
}

export function validatePreviewSettings(startSeconds: number, durationSeconds: number) {
  if (!Number.isFinite(startSeconds) || startSeconds < 0) {
    return "Preview start must be a valid non-negative number.";
  }
  if (!Number.isFinite(durationSeconds) || durationSeconds < 15 || durationSeconds > 45) {
    return "Preview duration must be between 15 and 45 seconds.";
  }
  if (Number(startSeconds.toFixed(2)) !== startSeconds || Number(durationSeconds.toFixed(2)) !== durationSeconds) {
    return "Preview settings can have no more than two decimal places.";
  }
  return null;
}

export function validateAudioDuration(
  audioSeconds: number,
  startSeconds: number,
  previewSeconds: number,
) {
  if (!Number.isFinite(audioSeconds) || audioSeconds <= 0) {
    return "The uploaded file has no readable audio duration.";
  }
  if (audioSeconds > MAX_AUDIO_SECONDS) {
    return "Original audio must be 10 minutes or shorter.";
  }
  if (audioSeconds < startSeconds + previewSeconds) {
    return "The requested preview range exceeds the original audio duration.";
  }
  return null;
}
