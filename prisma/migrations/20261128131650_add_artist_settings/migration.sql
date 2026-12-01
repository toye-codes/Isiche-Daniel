-- CreateTable
CREATE TABLE "ArtistSettings" (
    "id" TEXT NOT NULL DEFAULT 'primary',
    "artistName" TEXT NOT NULL DEFAULT 'Isiche Daniel',
    "contactEmail" TEXT NOT NULL DEFAULT '',
    "instagramUrl" TEXT NOT NULL DEFAULT 'https://www.instagram.com/',
    "youtubeUrl" TEXT NOT NULL DEFAULT 'https://www.youtube.com/',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ArtistSettings_pkey" PRIMARY KEY ("id")
);

-- Insert the single authoritative settings row using the configured defaults.
INSERT INTO "ArtistSettings" ("id", "artistName", "contactEmail", "instagramUrl", "youtubeUrl", "updatedAt")
VALUES ('primary', 'Isiche Daniel', '', 'https://www.instagram.com/', 'https://www.youtube.com/', CURRENT_TIMESTAMP);
