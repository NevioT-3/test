import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getStatistics(_req: Request, res: Response) {
  const fuelTypes = ['GASOLINE', 'DIESEL', 'GPL', 'METHANE'];

  const averages = await Promise.all(
    fuelTypes.map(async (fuelType) => {
      const result = await prisma.fuelPrice.aggregate({
        _avg: { price: true },
        where: { fuelType: fuelType as any },
      });
      return {
        fuelType,
        averagePrice: Number(result._avg?.price?.toFixed(3) ?? 0),
      };
    })
  );

  const cheapest = await prisma.fuelPrice.findFirst({
    orderBy: { price: 'asc' },
    include: { station: true },
  });

  const totalStations = await prisma.station.count();
  const historyCount = await prisma.priceHistory.count();

  res.json({
    averages,
    cheapestStation: cheapest
      ? {
          station: cheapest.station,
          fuelType: cheapest.fuelType,
          price: cheapest.price,
          updatedAt: cheapest.updatedAt,
        }
      : null,
    totalStations,
    totalHistoryRecords: historyCount,
  });
}
