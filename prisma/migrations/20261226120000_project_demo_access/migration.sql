-- CreateEnum
CREATE TYPE "DemoAccess" AS ENUM ('AVAILABLE', 'ON_REQUEST');

-- AlterTable
ALTER TABLE "projects" ADD COLUMN "fleetSlug" TEXT,
ADD COLUMN "demoAccess" "DemoAccess" NOT NULL DEFAULT 'ON_REQUEST',
ADD COLUMN "demoRole" TEXT,
ADD COLUMN "demoEmail" TEXT,
ADD COLUMN "demoPassword" TEXT,
ADD COLUMN "demoNote" TEXT;
