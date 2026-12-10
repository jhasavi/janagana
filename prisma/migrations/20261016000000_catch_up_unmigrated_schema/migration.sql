-- Catch-up for schema changes that reached schema.prisma without a migration:
--   * Tenant public branding columns (added 2026-06-11)
--   * Sponsors module: Sponsor, SponsorInvoice, SponsorInvoiceStatus,
--     PaymentPurpose.SPONSORSHIP and PaymentRecord.sponsorInvoiceId (added 2026-07-20)
--
-- These were applied to existing databases outside the migration history, so
-- every statement here is idempotent: it adds what is missing and leaves
-- anything that already exists untouched.

-- CreateEnum
DO $$
BEGIN
  CREATE TYPE "SponsorInvoiceStatus" AS ENUM ('DRAFT', 'SENT', 'PAID', 'VOID');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- AlterEnum
ALTER TYPE "PaymentPurpose" ADD VALUE IF NOT EXISTS 'SPONSORSHIP';

-- AlterTable
ALTER TABLE "Tenant"
  ADD COLUMN IF NOT EXISTS "logoUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "publicContactEmail" TEXT,
  ADD COLUMN IF NOT EXISTS "publicContactPhone" TEXT,
  ADD COLUMN IF NOT EXISTS "publicTagline" TEXT;

-- CreateTable
CREATE TABLE IF NOT EXISTS "Sponsor" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "tier" TEXT,
    "contactName" TEXT,
    "contactEmail" TEXT,
    "contactPhone" TEXT,
    "website" TEXT,
    "notes" TEXT,
    "eventId" TEXT,
    "stripeCustomerId" TEXT,
    "archivedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Sponsor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "SponsorInvoice" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "sponsorId" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "amountCents" INTEGER NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "status" "SponsorInvoiceStatus" NOT NULL DEFAULT 'DRAFT',
    "dueDate" TIMESTAMP(3),
    "stripeInvoiceId" TEXT,
    "hostedInvoiceUrl" TEXT,
    "sentAt" TIMESTAMP(3),
    "paidAt" TIMESTAMP(3),
    "voidedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SponsorInvoice_pkey" PRIMARY KEY ("id")
);

-- AlterTable
ALTER TABLE "PaymentRecord" ADD COLUMN IF NOT EXISTS "sponsorInvoiceId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "Sponsor_stripeCustomerId_key" ON "Sponsor"("stripeCustomerId");
CREATE INDEX IF NOT EXISTS "Sponsor_tenantId_idx" ON "Sponsor"("tenantId");
CREATE INDEX IF NOT EXISTS "Sponsor_eventId_idx" ON "Sponsor"("eventId");
CREATE UNIQUE INDEX IF NOT EXISTS "SponsorInvoice_stripeInvoiceId_key" ON "SponsorInvoice"("stripeInvoiceId");
CREATE INDEX IF NOT EXISTS "SponsorInvoice_tenantId_idx" ON "SponsorInvoice"("tenantId");
CREATE INDEX IF NOT EXISTS "SponsorInvoice_sponsorId_idx" ON "SponsorInvoice"("sponsorId");
CREATE INDEX IF NOT EXISTS "SponsorInvoice_tenantId_status_idx" ON "SponsorInvoice"("tenantId", "status");
CREATE INDEX IF NOT EXISTS "PaymentRecord_sponsorInvoiceId_idx" ON "PaymentRecord"("sponsorInvoiceId");

-- AddForeignKey
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'PaymentRecord_sponsorInvoiceId_fkey') THEN
    ALTER TABLE "PaymentRecord" ADD CONSTRAINT "PaymentRecord_sponsorInvoiceId_fkey" FOREIGN KEY ("sponsorInvoiceId") REFERENCES "SponsorInvoice"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'Sponsor_tenantId_fkey') THEN
    ALTER TABLE "Sponsor" ADD CONSTRAINT "Sponsor_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'Sponsor_eventId_fkey') THEN
    ALTER TABLE "Sponsor" ADD CONSTRAINT "Sponsor_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SponsorInvoice_tenantId_fkey') THEN
    ALTER TABLE "SponsorInvoice" ADD CONSTRAINT "SponsorInvoice_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SponsorInvoice_sponsorId_fkey') THEN
    ALTER TABLE "SponsorInvoice" ADD CONSTRAINT "SponsorInvoice_sponsorId_fkey" FOREIGN KEY ("sponsorId") REFERENCES "Sponsor"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;
