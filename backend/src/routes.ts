import { Router } from 'express';
import * as stationController from './controllers/stationController';
import * as priceController from './controllers/priceController';
import * as statisticsController from './controllers/statisticsController';

const router = Router();

router.get('/stations', stationController.getStations);
router.get('/stations/:id', stationController.getStationById);
router.get('/stations/nearby', stationController.getNearbyStations);

router.get('/prices/latest', priceController.getLatestPrices);
router.get('/prices/history', priceController.getPriceHistory);
router.get('/prices/history/csv', priceController.exportPriceHistoryCSV);

router.get('/statistics', statisticsController.getStatistics);

export default router;
