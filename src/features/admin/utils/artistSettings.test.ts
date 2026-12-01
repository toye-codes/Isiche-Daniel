import assert from "node:assert/strict";
import test from "node:test";
import { validateArtistSettings } from "./artistSettings";

const validSettings = {
  artistName: "Isiche Daniel",
  contactEmail: "studio@example.com",
  instagramUrl: "https://www.instagram.com/isiche/",
  youtubeUrl: "https://www.youtube.com/@isiche",
};

test("validates and normalizes the four artist settings", () => {
  assert.deepEqual(validateArtistSettings(validSettings), {
    success: true,
    settings: validSettings,
  });
  assert.deepEqual(
    validateArtistSettings({ ...validSettings, artistName: "  Isiche Daniel  " }),
    { success: true, settings: validSettings },
  );
});

test("rejects invalid email and non-web social URLs but allows blank optional values", () => {
  assert.equal(validateArtistSettings({ ...validSettings, contactEmail: "not-an-email" }).success, false);
  assert.equal(validateArtistSettings({ ...validSettings, instagramUrl: "javascript:alert(1)" }).success, false);
  assert.deepEqual(
    validateArtistSettings({ ...validSettings, contactEmail: "", instagramUrl: "", youtubeUrl: "" }),
    {
      success: true,
      settings: { artistName: "Isiche Daniel", contactEmail: "", instagramUrl: "", youtubeUrl: "" },
    },
  );
});
