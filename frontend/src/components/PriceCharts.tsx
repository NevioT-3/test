import { Box, Typography, Paper } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { FuelType } from '../types';

interface DailyEntry {
  date: string;
  GASOLINE?: number;
  DIESEL?: number;
  GPL?: number;
  METHANE?: number;
}

interface PriceChartsProps {
  history: DailyEntry[];
}

function PriceCharts({ history }: PriceChartsProps) {
  const colors: Record<FuelType, string> = {
    GASOLINE: '#1976d2',
    DIESEL: '#388e3c',
    GPL: '#f57c00',
    METHANE: '#7b1fa2',
  };

  return (
    <Paper sx={{ p: 2, mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        Andamento prezzi ultimi 30 giorni
      </Typography>
      <Box sx={{ width: '100%', minHeight: 360 }}>
        <ResponsiveContainer width="100%" height={340}>
          <LineChart data={history} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="GASOLINE" stroke={colors.GASOLINE} dot={false} />
            <Line type="monotone" dataKey="DIESEL" stroke={colors.DIESEL} dot={false} />
            <Line type="monotone" dataKey="GPL" stroke={colors.GPL} dot={false} />
            <Line type="monotone" dataKey="METHANE" stroke={colors.METHANE} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}

export default PriceCharts;
