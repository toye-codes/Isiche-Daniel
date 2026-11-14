let activePreview: HTMLAudioElement | null = null;

export function claimLoopPreview(audio: HTMLAudioElement) {
  if (activePreview === audio) return;
  const previousPreview = activePreview;
  activePreview = audio;
  previousPreview?.pause();
}

export function releaseLoopPreview(audio: HTMLAudioElement) {
  if (activePreview === audio) activePreview = null;
}
