"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const client_1 = require("@prisma/client");
dotenv_1.default.config();
const prisma = new client_1.PrismaClient();
const stations = [
    {
        name: 'Q8 Torino Centro',
        brand: 'Q8',
        address: 'Corso Vittorio Emanuele II 132',
        city: 'Torino',
        province: 'TO',
        latitude: 45.064,
        longitude: 7.682,
    },
    {
        name: 'IP Alessandria Ovest',
        brand: 'IP',
        address: 'Strada Valenza 60',
        city: 'Alessandria',
        province: 'AL',
        latitude: 44.912,
        longitude: 8.618,
    },
    {
        name: 'Esso Cuneo',
        brand: 'Esso',
        address: 'Via Torino 89',
        city: 'Cuneo',
        province: 'CN',
        latitude: 44.388,
        longitude: 7.546,
    },
    {
        name: 'Eni Novara Nord',
        brand: 'Eni',
        address: 'Strada Statale 11 130',
        city: 'Novara',
        province: 'NO',
        latitude: 45.470,
        longitude: 8.621,
    },
    {
        name: 'TotalEnergies Asti Sud',
        brand: 'TotalEnergies',
        address: 'Strada Torino 121',
        city: 'Asti',
        province: 'AT',
        latitude: 44.902,
        longitude: 8.206,
    },
    {
        name: 'Shell Biella',
        brand: 'Shell',
        address: 'Via Pietro Micca 28',
        city: 'Biella',
        province: 'BI',
        latitude: 45.561,
        longitude: 8.052,
    },
    {
        name: 'Q8 Vercelli',
        brand: 'Q8',
        address: 'Corso Italia 47',
        city: 'Vercelli',
        province: 'VC',
        latitude: 45.320,
        longitude: 8.422,
    },
    {
        name: 'IP Verbania Lago',
        brand: 'IP',
        address: 'Via Pergine 18',
        city: 'Verbania',
        province: 'VB',
        latitude: 45.930,
        longitude: 8.557,
    },
];
const fuelTypes = ['GASOLINE', 'DIESEL', 'GPL', 'METHANE'];
function getPrice(fuelType) {
    switch (fuelType) {
        case 'GASOLINE':
            return 1.95 + Math.random() * 0.12;
        case 'DIESEL':
            return 1.85 + Math.random() * 0.12;
        case 'GPL':
            return 0.95 + Math.random() * 0.08;
        case 'METHANE':
            return 1.25 + Math.random() * 0.15;
        default:
            return 1.9;
    }
}
async function main() {
    await prisma.priceHistory.deleteMany();
    await prisma.fuelPrice.deleteMany();
    await prisma.station.deleteMany();
    const createdStations = await Promise.all(stations.map((station) => prisma.station.create({ data: station })));
    await Promise.all(createdStations.flatMap((station) => fuelTypes.map((fuelType) => prisma.fuelPrice.create({
        data: {
            stationId: station.id,
            fuelType,
            price: Number(getPrice(fuelType).toFixed(3)),
        },
    }))));
    const prices = await prisma.fuelPrice.findMany();
    await Promise.all(prices.map((price) => prisma.priceHistory.create({
        data: {
            stationId: price.stationId,
            fuelType: price.fuelType,
            price: price.price,
            recordedAt: new Date(),
        },
    })));
    console.log('Seed completato.');
}
main()
    .catch((error) => {
    console.error(error);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
