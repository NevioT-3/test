import { useEffect, useMemo, useState } from 'react';
import { Box, Grid, Paper, Typography, CircularProgress } from '@mui/material';
import { fetchStatistics, fetchPriceHistory } from '../api/api';
import PriceCharts from '../components/PriceCharts';
import { PriceHistoryEntry, FuelType } from '../types';

function DashboardPage() {
  const [statistics, setStatistics] = useState<any>(null);
  const [history, setHistory] = useState<PriceHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const stats = await fetchStatistics();
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const historyData = await fetchPriceHistory({ startDate: thirtyDaysAgo.toISOString() });
      setStatistics(stats);
      setHistory(historyData);
      setLoading(false);
    }
    load();
  }, []);

  const chartData = useMemo(() => {
    const grouped: Record<string, Record<FuelType, number[]>> = {};
    history.forEach((entry) => {
      const date = new Date(entry.recordedAt).toLocaleDateString('it-IT');
      grouped[date] = grouped[date] || { GASOLINE: [], DIESEL: [], GPL: [], METHANE: [] };
      grouped[date][entry.fuelType].push(entry.price);
    });

    return Object.entries(grouped)
      .map(([date, values]) => ({
        date,
        GASOLINE: values.GASOLINE.length ? Number((values.GASOLINE.reduce((a, b) => a + b, 0) / values.GASOLINE.length).toFixed(3)) : undefined,
        DIESEL: values.DIESEL.length ? Number((values.DIESEL.reduce((a, b) => a + b, 0) / values.DIESEL.length).toFixed(3)) : undefined,
        GPL: values.GPL.length ? Number((values.GPL.reduce((a, b) => a + b, 0) / values.GPL.length).toFixed(3)) : undefined,
        METHANE: values.METHANE.length ? Number((values.METHANE.reduce((a, b) => a + b, 0) / values.METHANE.length).toFixed(3)) : undefined,
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [history]);

  if (loading || !statistics) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle2">Totale distributori monitorati</Typography>
            <Typography variant="h3">{statistics.totalStations}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle2">Record storico di prezzi</Typography>
            <Typography variant="h3">{statistics.totalHistoryRecords}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle2">Distributore più economico</Typography>
            <Typography variant="h6">{statistics.cheapestStation?.station.name}</Typography>
            <Typography>{statistics.cheapestStation?.fuelType} a {statistics.cheapestStation?.price.toFixed(3)} €/L</Typography>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {statistics.averages.map((item: { fuelType: FuelType; averagePrice: number }) => (
          <Grid item xs={12} sm={6} md={3} key={item.fuelType}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="subtitle2">Prezzo medio {item.fuelType}</Typography>
              <Typography variant="h4">{item.averagePrice.toFixed(3)} €/L</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <PriceCharts history={chartData} />
    </Box>
  );
}

export default DashboardPage;
