import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { fetchPriceHistory, downloadPriceHistoryCSV } from '../api/api';
import { PriceHistoryEntry } from '../types';

function HistoryPage() {
  const [history, setHistory] = useState<PriceHistoryEntry[]>([]);

  useEffect(() => {
    async function loadHistory() {
      const records = await fetchPriceHistory({});
      setHistory(records.slice(0, 100));
    }
    loadHistory();
  }, []);

  const exportCsv = async () => {
    const blob = await downloadPriceHistoryCSV();
    const url = window.URL.createObjectURL(new Blob([blob]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'price-history.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Storico prezzi
      </Typography>

      <Paper sx={{ p: 3, mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="body1">Ultimi 100 record storici dei prezzi.</Typography>
        <Button variant="contained" onClick={exportCsv}>
          Esporta CSV
        </Button>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Distributore</TableCell>
              <TableCell>Comune</TableCell>
              <TableCell>Carburante</TableCell>
              <TableCell>Prezzo</TableCell>
              <TableCell>Data</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {history.map((record) => (
              <TableRow key={record.id}>
                <TableCell>{record.station.name}</TableCell>
                <TableCell>{record.station.city}</TableCell>
                <TableCell>{record.fuelType}</TableCell>
                <TableCell>{record.price.toFixed(3)} €/L</TableCell>
                <TableCell>{new Date(record.recordedAt).toLocaleString('it-IT')}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default HistoryPage;
