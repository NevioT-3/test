import axios from 'axios';
import { Station, Price, StatisticsResponse, PriceHistoryEntry, FuelType } from '../types';

const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';
const api = axios.create({ baseURL: baseUrl, timeout: 12000 });

export async function fetchStations(params?: Record<string, any>) {
  const response = await api.get<Station[]>('/stations', { params });
  return response.data;
}

export async function fetchNearbyStations(query: Record<string, any>) {
  const response = await api.get<Station[]>('/stations/nearby', { params: query });
  return response.data;
}

export async function fetchStatistics() {
  const response = await api.get<StatisticsResponse>('/statistics');
  return response.data;
}

export async function fetchPriceHistory(query: Record<string, any>) {
  const response = await api.get<PriceHistoryEntry[]>('/prices/history', { params: query });
  return response.data;
}

export async function fetchLatestPrices(query?: Record<string, any>) {
  const response = await api.get<Price[]>('/prices/latest', { params: query });
  return response.data;
}

export async function downloadPriceHistoryCSV() {
  const response = await api.get('/prices/history/csv', { responseType: 'blob' });
  return response.data;
}
