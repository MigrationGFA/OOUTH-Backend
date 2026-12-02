import type { PrismaClient } from "@prisma/client";

const hospitalWards = [
  { id: "ward_soga_amusa", name: "Soga Amusa Private Ward", beds: ["1", "2"] },
  { id: "ward_medi_proze", name: "Medi Proze Ward", beds: ["1", "2"] },
] as const;

export async function ensureHospitalWards(prisma: PrismaClient) {
  for (const ward of hospitalWards) {
    await prisma.ward.upsert({ where: { id: ward.id }, update: {}, create: { id: ward.id, name: ward.name } });
    for (const label of ward.beds) {
      const id = `${ward.id}_bed_${label}`;
      await prisma.bed.upsert({ where: { id }, update: {}, create: { id, wardId: ward.id, label } });
    }
  }
  await retireMedicalWardA(prisma);
}

async function retireMedicalWardA(prisma: PrismaClient) {
  const stray = await prisma.ward.findMany({ where: { name: "Medical Ward A" } });
  if (stray.length === 0) return;
  const officialIds = hospitalWards.map((ward) => ward.id);
  const freeBeds = async () => prisma.bed.findMany({ where: { wardId: { in: [...officialIds] }, patientUserId: null }, orderBy: { id: "asc" } });
  for (const ward of stray) {
    const staying = await prisma.admission.findMany({ where: { wardId: ward.id, dischargeStatus: { not: "discharged" } } });
    for (const admission of staying) {
      const [bed] = await freeBeds();
      if (!bed) break;
      await prisma.admission.update({ where: { id: admission.id }, data: { wardId: bed.wardId, bedId: bed.id } });
      await prisma.bed.update({ where: { id: bed.id }, data: { patientUserId: admission.patientUserId } });
      if (admission.bedId !== bed.id) await prisma.bed.updateMany({ where: { id: admission.bedId }, data: { patientUserId: null } });
    }
    const occupied = await prisma.bed.findMany({ where: { wardId: ward.id, patientUserId: { not: null } } });
    for (const old of occupied) {
      if (!old.patientUserId) continue;
      const [bed] = await freeBeds();
      if (!bed) break;
      await prisma.bed.update({ where: { id: bed.id }, data: { patientUserId: old.patientUserId } });
      await prisma.admission.updateMany({ where: { patientUserId: old.patientUserId, dischargeStatus: { not: "discharged" }, wardId: ward.id }, data: { wardId: bed.wardId, bedId: bed.id } });
      await prisma.bed.update({ where: { id: old.id }, data: { patientUserId: null } });
    }
    await prisma.shift.updateMany({ where: { wardId: ward.id }, data: { wardId: hospitalWards[0].id } });
    await prisma.bed.deleteMany({ where: { wardId: ward.id } });
    await prisma.ward.delete({ where: { id: ward.id } });
  }
}
