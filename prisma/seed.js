const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  await prisma.announcement.deleteMany();
  await prisma.event.deleteMany();
  await prisma.task.deleteMany();
  await prisma.checklistItem.deleteMany();
  await prisma.checklist.deleteMany();
  await prisma.user.deleteMany();
  await prisma.position.deleteMany();
  await prisma.department.deleteMany();
  await prisma.unit.deleteMany();

  const unit = await prisma.unit.create({ data: { name: 'Savanna Rooftop', location: 'Centro' } });
  const deptBar = await prisma.department.create({ data: { name: 'Bar' } });
  const deptSecurity = await prisma.department.create({ data: { name: 'Segurança' } });
  const posBartender = await prisma.position.create({ data: { name: 'Bartender' } });

  const user1 = await prisma.user.create({ data: { name: 'Mariana', email: 'mariana@example.com', password: 'pass', role: 'COLABORADOR', unitId: unit.id, departmentId: deptBar.id, positionId: posBartender.id } });
  const user2 = await prisma.user.create({ data: { name: 'Paulo', email: 'paulo@example.com', password: 'pass', role: 'COLABORADOR', unitId: unit.id, departmentId: deptSecurity.id } });

  const checklist = await prisma.checklist.create({ data: { name: 'Beliche do setor', sector: 'Bar', ownerId: user1.id } });
  await prisma.checklistItem.createMany({ data: [ { label: 'Checar estoque de bebidas', checklistId: checklist.id }, { label: 'Organizar insumos e copos', checklistId: checklist.id }, { label: 'Revisar máquinas de gelo', checklistId: checklist.id } ] });

  const task1 = await prisma.task.create({ data: { title: 'Montar bar do lounge VIP', status: 'IN_PROGRESS', priority: 'HIGH', unitId: unit.id, assigneeId: user1.id, checklistId: checklist.id } });
  const task2 = await prisma.task.create({ data: { title: 'Revisar checklist de segurança', status: 'PENDING', priority: 'MEDIUM', unitId: unit.id, assigneeId: user2.id, departmentId: deptSecurity.id } });

  await prisma.event.create({ data: { name: 'Balada Sunset', startDate: new Date(), status: 'CONFIRMED', unitId: unit.id } });
  await prisma.announcement.create({ data: { title: 'Reunião rápida às 17:30', body: 'Todos os colaboradores do turno devem participar no salão principal.', target: 'ALL', unitId: unit.id } });

  console.log('Seed finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
