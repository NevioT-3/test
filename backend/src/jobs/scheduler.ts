import cron from 'node-cron';
import { refreshLatestPrices } from '../services/fuelDataService';

export function startScheduler() {
  cron.schedule('0 * * * *', async () => {
    try {
      console.log('[Scheduler] Avvio job di aggiornamento prezzi');
      await refreshLatestPrices();
    } catch (error) {
      console.error('[Scheduler] Errore nel job orario', error);
    }
  });
}
