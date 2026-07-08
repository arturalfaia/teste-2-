import { PrismaClient } from '@prisma/client';
import { IncomingMessage } from 'http';

const prisma = new PrismaClient();

async function parseJson(req: IncomingMessage) {
  return new Promise<any>((resolve) => {
    let data = '';
    req.on('data', (chunk) => (data += chunk));
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (e) {
        resolve({});
      }
    });
  });
}

export default async function handler(req: any, res: any) {
  try {
    if (req.method === 'GET') {
      const tasks = await prisma.task.findMany({ include: { assignee: true, unit: true, department: true } });
      return res.status(200).json(tasks);
    }

    if (req.method === 'POST') {
      const body = req.body ?? (await parseJson(req));
      const created = await prisma.task.create({ data: {
        title: body.title || 'Sem título',
        description: body.description || null,
        status: body.status || 'PENDING',
        priority: body.priority || 'MEDIUM',
        unitId: body.unitId || '',
        assigneeId: body.assigneeId || null,
        departmentId: body.departmentId || null,
        eventId: body.eventId || null,
      }});

      return res.status(201).json(created);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: String(err) });
  }
}
