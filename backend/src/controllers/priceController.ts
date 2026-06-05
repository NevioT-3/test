import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

type FuelType = 'GASOLINE' | 'DIESEL' | 'GPL' | 'METHANE';

const prisma = new PrismaClient();

export async function getLatestPrices(req: Request, res: Response) {
  const { fuelType, stationId } = req.query;
  const filter: any = {};

  if (fuelType) filter.fuelType = String(fuelType).toUpperCase();
  if (stationId) filter.stationId = Number(stationId);

  const prices = await prisma.fuelPrice.findMany({
    where: filter,
    include: { station: true },
  });

  res.json(prices);
}

export async function getPriceHistory(req: Request, res: Response) {
  const { stationId, fuelType, startDate, endDate } = req.query;
  const where: any = {};

  if (stationId) where.stationId = Number(stationId);
  if (fuelType) where.fuelType = String(fuelType).toUpperCase();
  if (startDate || endDate) {
    where.recordedAt = {};
    if (startDate) where.recordedAt.gte = new Date(String(startDate));
    if (endDate) where.recordedAt.lte = new Date(String(endDate));
  }

  const history = await prisma.priceHistory.findMany({
    where,
    orderBy: { recordedAt: 'desc' },
    include: { station: true },
  });

  res.json(history);
}

export async function exportPriceHistoryCSV(req: Request, res: Response) {
  const history = await prisma.priceHistory.findMany({
    include: { station: true },
    orderBy: { recordedAt: 'desc' },
    take: 500,
  });

  const header = 'Station name,City,Province,Fuel type,Price,Recorded at\n';
  const rows = history
    .map((entry) =>
      [
        entry.station.name,
        entry.station.city,
        entry.station.province,
        entry.fuelType,
        entry.price.toFixed(3),
        entry.recordedAt.toISOString(),
      ].join(',')
    )
    .join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="price-history.csv"');
  res.send(header + rows);
}
