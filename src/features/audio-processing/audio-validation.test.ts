import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_PREVIEW_SECONDS,
  MAX_AUDIO_BYTES,
  validateAudioDuration,
  validatePreviewSettings,
  isAudioSizeAllowed,
} from "./audio-validation";

test("audio size limit accepts non-empty files up to 50 MiB", () => {
  assert.equal(isAudioSizeAllowed(1), true);
  assert.equal(isAudioSizeAllowed(MAX_AUDIO_BYTES), true);
  assert.equal(isAudioSizeAllowed(MAX_AUDIO_BYTES + 1), false);
  assert.equal(isAudioSizeAllowed(0), false);
});

test("preview settings default to 15 seconds and enforce the allowed range", () => {
  assert.equal(DEFAULT_PREVIEW_SECONDS, 15);
  assert.equal(validatePreviewSettings(0, 15), null);
  assert.equal(validatePreviewSettings(0, 30), null);
  assert.equal(validatePreviewSettings(2, 45), null);
  assert.notEqual(validatePreviewSettings(-1, 15), null);
  assert.notEqual(validatePreviewSettings(0, 14), null);
  assert.notEqual(validatePreviewSettings(0, 46), null);
});

test("audio duration is limited to ten minutes and must contain the preview range", () => {
  assert.equal(validateAudioDuration(600, 0, 15), null);
  assert.notEqual(validateAudioDuration(601, 0, 15), null);
  assert.notEqual(validateAudioDuration(14, 0, 15), null);
  assert.equal(validateAudioDuration(45, 10, 35), null);
});
