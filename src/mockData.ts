// src/mockData.ts
import { type Transaction, type PriceDataPoint, type LiquidityPool } from './type.ts';

// Mock Transaction Data (Latest 5 trades)
export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', time: '12:44:02 PM', pair: 'USDX/ETH', type: 'Buy', amount: 0.5, price: 3450.22 },
  { id: 't2', time: '12:43:55 PM', pair: 'USDX/ETH', type: 'Sell', amount: 1.2, price: 3450.05 },
  { id: 't3', time: '12:43:40 PM', pair: 'USDX/ETH', type: 'Buy', amount: 0.1, price: 3450.15 },
  { id: 't4', time: '12:43:30 PM', pair: 'USDX/ETH', type: 'Buy', amount: 2.0, price: 3450.20 },
  { id: 't5', time: '12:43:10 PM', pair: 'USDX/ETH', type: 'Sell', amount: 0.8, price: 3449.98 },
];

// Mock Price Chart Data
export const MOCK_PRICE_DATA: PriceDataPoint[] = [
  { time: '10:00', price: 3400 },
  { time: '10:10', price: 3415 },
  { time: '10:20', price: 3405 },
  { time: '10:30', price: 3430 },
  { time: '10:40', price: 3425 },
  { time: '10:50', price: 3450 },
  { time: '11:00', price: 3445 },
];

// Mock Liquidity Pool Data
export const MOCK_POOL_DATA: LiquidityPool = {
  tokenA: 'USDX',
  tokenB: 'ETH',
  reserveA: 5000000, // $5M in USDX
  reserveB: 1449.27, // ~$5M in ETH (for 50/50 balance)
};