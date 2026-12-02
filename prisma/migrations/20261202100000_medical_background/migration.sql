CREATE TABLE "MedicalBackgroundEntry" (
    "id" TEXT NOT NULL,
    "patientUserId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "detail" TEXT NOT NULL,
    "recordedByUserId" TEXT NOT NULL,
    "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MedicalBackgroundEntry_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "MedicalBackgroundEntry_patientUserId_recordedAt_idx" ON "MedicalBackgroundEntry"("patientUserId", "recordedAt");
