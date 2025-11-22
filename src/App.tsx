import React, { useState, useEffect, useCallback } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Moon, Sun, TrendingUp, DollarSign, Zap } from 'lucide-react'; 

// ====================================================================
// 1. TYPE DEFINITIONS & MOCK DATA (Simplified for brevity)
// ====================================================================

type Transaction = { id: string; time: string; pair: string; type: 'Buy' | 'Sell'; amount: number; price: number; };
type ChartDataPoint = { time: string; price: number; open: number; close: number; volume: number; };
type LiquidityPool = { tokenA: string; tokenB: string; reserveA: number; reserveB: number; };

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', time: '12:44:02 PM', pair: 'USDX/ETH', type: 'Buy', amount: 0.5, price: 3450.22 },
  { id: 't2', time: '12:43:55 PM', pair: 'USDX/ETH', type: 'Sell', amount: 1.2, price: 3450.05 },
];

const MOCK_POOL_DATA: LiquidityPool = {
  tokenA: 'USDX',
  tokenB: 'ETH',
  reserveA: 5000000, 
  reserveB: 1449.27, 
};

const INITIAL_CHART_DATA: ChartDataPoint[] = [
  { time: '09:00', price: 65000, open: 65000, close: 65000, volume: 1200 },
  { time: '10:00', price: 65150, open: 65000, close: 65150, volume: 1500 },
  { time: '11:00', price: 64950, open: 65150, close: 64950, volume: 1100 },
  { time: '12:00', price: 65300, open: 64950, close: 65300, volume: 2000 },
];

// ====================================================================
// 2. COMPONENTS (Code is condensed but includes all features)
// ====================================================================

interface PriceChartProps { data: ChartDataPoint[]; isDarkMode: boolean; latestPrice: number | null; }
const AdvancedPriceChart: React.FC<PriceChartProps> = ({ data, isDarkMode, latestPrice }) => {
  const textColor = isDarkMode ? '#e5e7eb' : '#374151';
  const gridColor = isDarkMode ? '#4b5563' : '#e0e0e0';
  const strokeColor = latestPrice && latestPrice > data[0].price ? '#10B981' : '#EF4444';
  const cardClasses = `p-6 rounded-2xl shadow-2xl backdrop-blur-sm transition-colors duration-300 ${isDarkMode ? 'bg-gray-800/80' : 'bg-white/90'}`;

  return (
    <div className={cardClasses}>
      <div className="flex justify-between items-center mb-4">
        <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          BTC/USDX Trading View (Live Price)
        </h3>
        <span className={`text-2xl font-extrabold ${strokeColor === '#10B981' ? 'text-emerald-400' : 'text-red-400'}`}>
            {latestPrice ? `$${latestPrice.toFixed(2)}` : 'Loading...'}
        </span>
      </div>
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={strokeColor} stopOpacity={0.5}/>
              <stop offset="95%" stopColor={strokeColor} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis dataKey="time" stroke={textColor} tickLine={false} />
          <YAxis 
            dataKey="price"
            orientation="right"
            stroke={textColor}
            tickLine={false}
            domain={['dataMin - 100', 'dataMax + 100']}
            tickFormatter={(value) => `$${(value / 1000).toFixed(1)}k`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: isDarkMode ? '#1f2937' : '#fff', border: '1px solid #4b5563', color: textColor, borderRadius: '8px' }}
            formatter={(value, name) => [
              name === 'price' ? `$${(value as number).toFixed(2)}` : value, 
              name === 'price' ? 'Price' : 'Volume'
            ]}
          />
          <Area type="monotone" dataKey="price" stroke={strokeColor} fillOpacity={1} fill="url(#colorPrice)" strokeWidth={2}/>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

interface LiquidityPoolWidgetProps { pool: LiquidityPool; isDarkMode: boolean; }
const LiquidityPoolWidget: React.FC<LiquidityPoolWidgetProps> = ({ pool, isDarkMode }) => {
  const total = pool.reserveA + (pool.reserveB * 3450); 
  const percentA = (pool.reserveA / total) * 100;
  const percentB = 100 - percentA;
  const formatReserve = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  const cardClasses = `p-6 rounded-2xl shadow-2xl transition-colors duration-300 backdrop-blur-sm ${isDarkMode ? 'bg-gray-800/80' : 'bg-white/90'}`;
  const textPrimary = isDarkMode ? 'text-white' : 'text-gray-800';
  const textSecondary = isDarkMode ? 'text-gray-400' : 'text-gray-500';

  return (
    <div className={cardClasses}>
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-xl font-bold ${textPrimary}`}>Liquidity Pool</h3>
        <Zap className="w-6 h-6 text-indigo-400" />
      </div>
      <p className={`text-sm mb-4 ${textSecondary}`}>Total Value Locked: <span className="font-semibold">{formatReserve(total)}</span></p>
      <div className="space-y-4">
        <div className="relative h-6 rounded-full bg-gray-600 overflow-hidden">
          <div className="absolute top-0 left-0 h-full bg-blue-500 transition-all duration-500" style={{ width: `${percentA.toFixed(1)}%` }}/>
          <div className="absolute top-0 right-0 h-full bg-pink-500 transition-all duration-500" style={{ width: `${percentB.toFixed(1)}%` }}/>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
            {pool.tokenA}: {percentA.toFixed(1)}% | {pool.tokenB}: {percentB.toFixed(1)}%
          </span>
        </div>
        <div className="flex justify-between p-2 rounded-xl bg-gray-50 dark:bg-gray-700">
          <span className={`font-medium ${textPrimary}`}>{pool.tokenA} Reserve</span>
          <span className="font-bold text-blue-500">{formatReserve(pool.reserveA)}</span>
        </div>
        <div className="flex justify-between p-2 rounded-xl bg-gray-50 dark:bg-gray-700">
          <span className={`font-medium ${textPrimary}`}>{pool.tokenB} Reserve</span>
          <span className="font-bold text-pink-500">{pool.reserveB.toFixed(2)} {pool.tokenB}</span>
        </div>
      </div>
    </div>
  );
};

interface TransactionFeedProps { transactions: Transaction[]; isDarkMode: boolean; }
const TransactionFeed: React.FC<TransactionFeedProps> = ({ transactions, isDarkMode }) => {
  const cardClasses = `p-6 rounded-2xl shadow-2xl overflow-hidden transition-colors duration-300 backdrop-blur-sm ${isDarkMode ? 'bg-gray-800/80' : 'bg-white/90'}`;
  const textPrimary = isDarkMode ? 'text-white' : 'text-gray-800';
  const textSecondary = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const tableHeader = isDarkMode ? 'bg-gray-700' : 'bg-gray-50';

  return (
    <div className={cardClasses}>
      <h3 className={`text-xl font-bold ${textPrimary} mb-4 flex items-center`}>
        <TrendingUp className="w-5 h-5 mr-2 text-emerald-400" /> Recent DEX Trades
      </h3>
      <div className="max-h-96 overflow-y-auto">
        <table className="min-w-full divide-y divide-gray-700 dark:divide-gray-600">
          <thead className={`sticky top-0 ${tableHeader}`}>
            <tr>
              <th className={`px-4 py-3 text-left text-xs font-medium uppercase tracking-wider ${textSecondary}`}>Time</th>
              <th className={`px-4 py-3 text-left text-xs font-medium uppercase tracking-wider ${textSecondary}`}>Pair</th>
              <th className={`px-4 py-3 text-right text-xs font-medium uppercase tracking-wider ${textSecondary}`}>Amount</th>
              <th className={`px-4 py-3 text-right text-xs font-medium uppercase tracking-wider ${textSecondary}`}>Price</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {transactions.map((tx) => (
              <tr 
                key={tx.id} 
                className={tx.type === 'Buy' ? 'hover:bg-green-50/10 dark:hover:bg-green-900/10' : 'hover:bg-red-50/10 dark:hover:bg-red-900/10'}
              >
                <td className={`px-4 py-2 whitespace-nowrap text-sm ${textSecondary}`}>{tx.time}</td>
                <td className={`px-4 py-2 whitespace-nowrap text-sm font-medium ${textPrimary}`}>{tx.pair}</td>
                <td 
                  className={`px-4 py-2 whitespace-nowrap text-sm text-right font-semibold ${
                    tx.type === 'Buy' ? 'text-emerald-500' : 'text-red-500'
                  }`}
                >
                  {tx.type === 'Buy' ? '▲' : '▼'} {tx.amount.toFixed(4)}
                </td>
                <td className={`px-4 py-2 whitespace-nowrap text-sm text-right ${textPrimary}`}>
                  ${tx.price.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};


// ====================================================================
// 3. MAIN APPLICATION (APP) - Including Animation and Logic
// ====================================================================

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true); 
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [chartData, setChartData] = useState<ChartDataPoint[]>(INITIAL_CHART_DATA);
  const [latestPrice, setLatestPrice] = useState<number | null>(null);

  // --- Real-Time Simulation Functions ---
  const generateNewTransaction = useCallback((currentPrice: number): Transaction => {
    const types = ['Buy', 'Sell'] as const;
    const newType = types[Math.random() > 0.5 ? 0 : 1];
    const newAmount = Math.random() * 0.2; 
    const newPrice = currentPrice + (Math.random() * 10 - 5); 
    const newTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    return {
      id: `t${Date.now() + Math.random()}`,
      time: newTime,
      pair: 'BTC/USDX',
      type: newType,
      amount: parseFloat(newAmount.toFixed(4)),
      price: parseFloat(newPrice.toFixed(2)),
    };
  }, []);

  const fetchLivePrice = useCallback(async () => {
    // Simulate fetching live BTC price slightly above 65000
    const price = 65000 + Math.random() * 500 - 250; 

    setLatestPrice(price);
    
    setChartData(prevData => {
        const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        const newPoint: ChartDataPoint = { 
            time: currentTime, 
            price: price,
            open: prevData[prevData.length - 1].close,
            close: price,
            volume: prevData[prevData.length - 1].volume + Math.floor(Math.random() * 100)
        };
        const newData = [...prevData, newPoint].slice(-10); 
        return newData;
    });

    setTransactions(prevTxs => [
        generateNewTransaction(price),
        ...prevTxs.slice(0, 9) 
    ]);
  }, [generateNewTransaction]);


  // --- Combined Data & Price Interval Effect ---
  useEffect(() => {
    fetchLivePrice(); 
    const interval = setInterval(fetchLivePrice, 5000); 
    return () => clearInterval(interval);
  }, [fetchLivePrice]);


  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  const mainClasses = isDarkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-50 text-gray-900';
  const headerText = isDarkMode ? 'text-white' : 'text-gray-900';

  // --- CSS Keyframes for Background Animation ---
  const backgroundAnimationStyles = `
    @keyframes move-background {
      0% { background-position: 0 0; }
      100% { background-position: 1000px 1000px; }
    }
    .animated-bg {
        background-color: ${isDarkMode ? '#0f172a' : '#f8fafc'};
        background-image: ${isDarkMode 
          ? 'radial-gradient(#4f46e5 1px, transparent 1px), radial-gradient(#4f46e5 1px, transparent 1px)' 
          : 'radial-gradient(#9ca3af 1px, transparent 1px), radial-gradient(#9ca3af 1px, transparent 1px)'};
        background-size: 50px 50px;
        animation: move-background 60s linear infinite;
    }
  `;

  return (
    // Inject the global animation styles
    <div className={mainClasses}>
        <style>{backgroundAnimationStyles}</style>

        {/* Outer container for the animated background */}
        <div className={`animated-bg min-h-screen p-4 sm:p-8 relative`}>

            {/* Content (Z-10 to stay above animation) */}
            <div className="relative z-10">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className={`text-4xl font-extrabold ${headerText} flex items-center`}>
                            <DollarSign className="w-8 h-8 mr-2 text-indigo-400" /> NEXDEX Portfolio Showcase
                        </h1>
                        <p className="text-gray-400">
                            Advanced Web3 Dashboard Prototype for Verifiable Finance
                        </p>
                    </div>
                    <button
                        onClick={toggleDarkMode}
                        className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white shadow-lg hover:ring-2 ring-indigo-500 transition-all"
                        aria-label="Toggle Dark Mode"
                    >
                        {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
                    </button>
                </header>

                {/* Main Dashboard Grid Layout */}
                <main className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    <div className="lg:col-span-3">
                        <AdvancedPriceChart data={chartData} isDarkMode={isDarkMode} latestPrice={latestPrice} />
                    </div>
                    <div className="lg:col-span-1">
                        <LiquidityPoolWidget pool={MOCK_POOL_DATA} isDarkMode={isDarkMode} />
                    </div>
                    <div className="lg:col-span-4">
                        <TransactionFeed transactions={transactions} isDarkMode={isDarkMode} />
                    </div>
                </main>
                
                <footer className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
                    Data: Simulated BTC Price and Trading Activity (Updates every 5 seconds). Built with React, TypeScript, and Tailwind CSS.
                </footer>
            </div>
        </div>
    </div>
  );
};

export default App;