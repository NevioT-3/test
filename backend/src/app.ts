import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import routes from './routes';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api', routes);

app.get('/health', (_, res) => {
  res.json({ status: 'ok', service: 'Piemonte Fuel Tracker API' });
});

export default app;
