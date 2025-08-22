import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import LiveTable from '../components/LiveTable';
import { useFinnhubWS } from '../hooks/useFinnhubWS';

const FX_SYMBOLS = [
  'OANDA:EUR_USD','OANDA:GBP_USD','OANDA:AUD_USD','OANDA:NZD_USD',
  'OANDA:USD_JPY','OANDA:USD_CHF','OANDA:USD_CAD',
  'OANDA:EUR_GBP','OANDA:EUR_JPY','OANDA:GBP_JPY','OANDA:AUD_JPY'
];

const CRYPTO_SYMBOLS = ['BINANCE:BTCUSDT','BINANCE:ETHUSDT'];

export default function Home() {
  const [section, setSection] = useState('macro');
  const fxTicks = useFinnhubWS(FX_SYMBOLS);
  const cryptoTicks = useFinnhubWS(CRYPTO_SYMBOLS);

  const TVCard = ({ title, symbols }) => (
    <div className="card">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold">{title}</h3>
        <span className="badge">TradingView</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {symbols.map((sym, i) => (
          <iframe
            key={i}
            title={sym}
            className="w-full rounded-md border border-gray-800"
            height="300"
            src={`https://s.tradingview.com/widgetembed/?symbol=${encodeURIComponent(sym)}&interval=5&hidesidetoolbar=1&symboledit=1&saveimage=0&toolbarbg=f1f3f6&studies=&theme=dark&style=1&timezone=Etc/UTC`}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      <Sidebar onSelect={setSection} />
      <main className="ml-64 p-6 w-full space-y-6">
        {section === 'macro' && (
          <div className="space-y-6">
            <TVCard title="Macro Realtime" symbols={[
              'TVC:DXY','CME_MINI:ES1!','CME_MINI:NQ1!','CBOT:ZB1!','COMEX:GC1!','NYMEX:CL1!'
            ]} />
          </div>
        )}
        {section === 'fx' && (
          <div className="space-y-6">
            <LiveTable title="FX Majors & Crosses — Realtime" symbols={FX_SYMBOLS} ticks={fxTicks} digits={5} />
          </div>
        )}
        {section === 'crypto' && (
          <div className="space-y-6">
            <LiveTable title="Crypto — Realtime" symbols={CRYPTO_SYMBOLS} ticks={cryptoTicks} digits={2} />
            <TVCard title="Crypto Charts" symbols={['BINANCE:BTCUSDT','BINANCE:ETHUSDT']} />
          </div>
        )}
        {section === 'charts' && (
          <div className="space-y-6">
            <TVCard title="Index & Rates" symbols={['SP:SPX','NASDAQ:NDX','AMEX:UUP','TVC:VIX']} />
          </div>
        )}
      </main>
    </div>
  );
}
