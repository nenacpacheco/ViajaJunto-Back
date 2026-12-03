-- CreateEnum
CREATE TYPE "TripColor" AS ENUM ('BLUE', 'TEAL', 'GREEN', 'YELLOW', 'ORANGE', 'RED', 'PINK', 'PURPLE');

-- AlterTable
ALTER TABLE "trip" ADD COLUMN "color" "TripColor";
