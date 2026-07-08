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
    const { id } = req.query || {};
    if (!id) return res.status(400).json({ error: 'Missing id' });

    if (req.method === 'GET') {
      const task = await prisma.task.findUnique({ where: { id: String(id) }, include: { assignee: true, unit: true, department: true } });
      return res.status(200).json(task);
    }

    if (req.method === 'PUT') {
      const body = req.body ?? (await parseJson(req));
      const updated = await prisma.task.update({ where: { id: String(id) }, data: body });
      return res.status(200).json(updated);
    }

    if (req.method === 'DELETE') {
      await prisma.task.delete({ where: { id: String(id) } });
      return res.status(204).end();
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: String(err) });
  }
}
