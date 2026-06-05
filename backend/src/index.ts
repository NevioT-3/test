import dotenv from 'dotenv';
import app from './app';
import { startScheduler } from './jobs/scheduler';

dotenv.config();

const port = Number(process.env.PORT || 4000);

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});

startScheduler();
