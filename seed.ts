import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const academy = await prisma.organization.upsert({
    where: { slug: "brain-strom-chess" },
    update: {},
    create: {
      name: "Brain Strom Chess Academy",
      slug: "brain-strom-chess",
      currency: "INR",
      timezone: "Asia/Kolkata"
    }
  });

  const parent = await prisma.parent.create({
    data: {
      organizationId: academy.id,
      name: "Demo Parent",
      phone: "+919999999999",
      whatsappNumber: "+919999999999"
    }
  });

  const student = await prisma.student.create({
    data: {
      organizationId: academy.id,
      parentId: parent.id,
      studentCode: "BCA-0001",
      firstName: "Demo",
      lastName: "Student",
      joiningDate: new Date()
    }
  });

  const batch = await prisma.batch.create({
    data: {
      organizationId: academy.id,
      name: "U-11 Advanced",
      level: "Advanced",
      monthlyFee: 2000,
      days: "Monday, Wednesday, Friday",
      startTime: "17:00",
      endTime: "18:00"
    }
  });

  await prisma.studentBatch.create({
    data: {
      studentId: student.id,
      batchId: batch.id,
      startDate: new Date()
    }
  });

  await prisma.feePlan.create({
    data: {
      organizationId: academy.id,
      name: "Monthly Chess Coaching",
      amount: 2000,
      frequency: "MONTHLY",
      dueDay: 5
    }
  });

  console.log("Seed complete:", academy.slug);
}

main().catch(console.error).finally(() => prisma.$disconnect());
