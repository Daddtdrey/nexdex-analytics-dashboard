// src/types.ts

// Defines the structure for a single trade/transaction event
export type Transaction = {
  id: string; // Unique identifier
  time: string; // Timestamp (e.g., '10:35:12 AM')
  pair: string; // The trading pair (e.g., 'ETH/USDX')
  type: 'Buy' | 'Sell'; // Type of transaction
  amount: number; // Amount of the base token traded
  price: number; // Price per token at the time of the trade
};

// Defines the structure for data points used in the Price Chart
export type PriceDataPoint = {
  time: string; // Time label (e.g., '10:00')
  price: number; // The price value at that time
};

// Defines the structure for the Liquidity Pool widget data
export type LiquidityPool = {
  tokenA: string; // Name of the first token (e.g., 'USDX')
  tokenB: string; // Name of the second token (e.g., 'ETH')
  reserveA: number; // Amount of Token A in the pool (in value)
  reserveB: number; // Amount of Token B in the pool (in amount of token)
};