import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  SelectChangeEvent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { fetchStations, fetchNearbyStations } from '../api/api';
import { Station, FuelType } from '../types';
import MapView from '../components/MapView';

const radii = [5, 10, 20, 50];
const fuelTypes: FuelType[] = ['GASOLINE', 'DIESEL', 'GPL', 'METHANE'];

function SearchPage() {
  const [stations, setStations] = useState<Station[]>([]);
  const [city, setCity] = useState('');
  const [province, setProvince] = useState('');
  const [fuelType, setFuelType] = useState('');
  const [radius, setRadius] = useState('10');
  const [sortByPrice, setSortByPrice] = useState(false);

  useEffect(() => {
    loadStations();
  }, []);

  const loadStations = async () => {
    const response = await fetchStations({ city, province, fuelType: fuelType || undefined, sort: sortByPrice ? 'price' : undefined });
    setStations(response);
  };

  const loadNearby = async () => {
    const response = await fetchNearbyStations({ lat: 45.07, lng: 7.69, radius, fuelType: fuelType || undefined });
    setStations(response);
  };

  const handleSearch = async () => {
    if (city.trim()) {
      await loadStations();
    } else {
      await loadNearby();
    }
  };

  const sortedStations = useMemo(() => {
    if (!sortByPrice || !fuelType) return stations;
    return [...stations].sort((a, b) => {
      const aPrice = a.latestPrices[fuelType as FuelType]?.price ?? Number.MAX_VALUE;
      const bPrice = b.latestPrices[fuelType as FuelType]?.price ?? Number.MAX_VALUE;
      return aPrice - bPrice;
    });
  }, [stations, sortByPrice, fuelType]);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Ricerca distributori
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField label="Comune" fullWidth value={city} onChange={(event) => setCity(event.target.value)} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField label="Provincia" fullWidth value={province} onChange={(event) => setProvince(event.target.value)} />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel>Carburante</InputLabel>
              <Select value={fuelType} label="Carburante" onChange={(event: SelectChangeEvent) => setFuelType(event.target.value)}>
                <MenuItem value="">Tutti</MenuItem>
                {fuelTypes.map((fuel) => (
                  <MenuItem key={fuel} value={fuel}>{fuel}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel>Raggio</InputLabel>
              <Select value={radius} label="Raggio" onChange={(event: SelectChangeEvent) => setRadius(event.target.value)}>
                {radii.map((value) => (
                  <MenuItem key={value} value={value}>{value} km</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={4}>
            <Button variant="contained" onClick={handleSearch} sx={{ mt: 1.5 }}>
              Cerca
            </Button>
            <Button variant="outlined" onClick={() => setSortByPrice((prev) => !prev)} sx={{ ml: 2, mt: 1.5 }}>
              Ordina per prezzo
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, mb: 3 }}>
            <Typography variant="h6" gutterBottom>Elenco risultati</Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Distributore</TableCell>
                    <TableCell>Comune</TableCell>
                    <TableCell>Prezzo</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {sortedStations.map((station) => (
                    <TableRow key={station.id}>
                      <TableCell>{station.name}</TableCell>
                      <TableCell>{station.city}</TableCell>
                      <TableCell>
                        {fuelType && station.latestPrices[fuelType as FuelType]?.price != null
                          ? `${station.latestPrices[fuelType as FuelType]?.price.toFixed(3)} €/L`
                          : '---'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, mb: 3 }}>
            <Typography variant="h6" gutterBottom>Mappa distributori</Typography>
            <MapView stations={stations.length ? stations : []} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default SearchPage;
