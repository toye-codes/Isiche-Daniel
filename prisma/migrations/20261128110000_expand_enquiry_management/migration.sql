CREATE TYPE "EnquiryStatus" AS ENUM ('NEW', 'IN_PROGRESS', 'CLOSED');

ALTER TABLE "Enquiry"
ADD COLUMN "engagementType" TEXT,
ADD COLUMN "phone" TEXT,
ADD COLUMN "date" DATE,
ADD COLUMN "location" TEXT,
ADD COLUMN "budget" TEXT,
ADD COLUMN "status" "EnquiryStatus" NOT NULL DEFAULT 'NEW';
