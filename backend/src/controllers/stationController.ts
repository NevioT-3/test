import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { calculateDistanceKilometers } from '../services/locationService';

const prisma = new PrismaClient();

export async function getStations(req: Request, res: Response) {
  const { city, province, fuelType, sort } = req.query;

  const filters: any = {};
  if (city) filters.city = { contains: String(city), mode: 'insensitive' };
  if (province) filters.province = { equals: String(province), mode: 'insensitive' };

  const stations = await prisma.station.findMany({
    where: filters,
    include: {
      fuelPrices: true,
    },
  });

  const result = stations.map((station) => {
    const prices = station.fuelPrices.reduce<Record<string, any>>((acc, price) => {
      acc[price.fuelType] = price;
      return acc;
    }, {});

    return {
      ...station,
      latestPrices: prices,
    };
  }) as Array<Record<string, any>>;

  if (fuelType || sort === 'price') {
    const type = fuelType ? String(fuelType).toUpperCase() : 'GASOLINE';
    result.sort((a, b) => {
      const aPrice = a.latestPrices[type]?.price ?? Number.MAX_VALUE;
      const bPrice = b.latestPrices[type]?.price ?? Number.MAX_VALUE;
      return aPrice - bPrice;
    });
  }

  res.json(result);
}

export async function getStationById(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: 'Invalid station id' });
  }

  const station = await prisma.station.findUnique({
    where: { id },
    include: {
      fuelPrices: true,
      priceHistory: true,
    },
  });

  if (!station) {
    return res.status(404).json({ message: 'Station not found' });
  }

  res.json(station);
}

export async function getNearbyStations(req: Request, res: Response) {
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);
  const radius = Number(req.query.radius) || 10;
  const fuelType = req.query.fuelType ? String(req.query.fuelType).toUpperCase() : undefined;

  if (!lat || !lng) {
    return res.status(400).json({ message: 'lat and lng are required' });
  }

  const stations = await prisma.station.findMany({ include: { fuelPrices: true } });

  const nearby = stations
    .map((station) => {
      const distance = calculateDistanceKilometers(lat, lng, station.latitude, station.longitude);
      const prices = station.fuelPrices.reduce<Record<string, any>>((acc, price) => {
        acc[price.fuelType] = price;
        return acc;
      }, {});
      return { station, distance, latestPrices: prices };
    })
    .filter((item) => item.distance <= radius)
    .filter((item) => {
      if (!fuelType) return true;
      return item.latestPrices[fuelType] != null;
    })
    .sort((a, b) => {
      if (!fuelType) return a.distance - b.distance;
      const aPrice = a.latestPrices[fuelType]?.price ?? Number.MAX_VALUE;
      const bPrice = b.latestPrices[fuelType]?.price ?? Number.MAX_VALUE;
      return aPrice - bPrice;
    })
    .map((item) => ({
      ...item.station,
      distance: Number(item.distance.toFixed(2)),
      latestPrices: item.latestPrices,
    }));

  res.json(nearby);
}
