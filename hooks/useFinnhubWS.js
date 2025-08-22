import { useEffect, useRef, useState } from 'react';

export function useFinnhubWS(symbols) {
  const [ticks, setTicks] = useState({}); // map {symbol: {p, s, t, v}}
  const wsRef = useRef(null);
  const token = process.env.NEXT_PUBLIC_FINNHUB_KEY;

  useEffect(() => {
    if (!token || !symbols?.length) return;
    let alive = true;
    let ws;
    let reconnectTimer;

    const connect = () => {
      ws = new WebSocket(`wss://ws.finnhub.io?token=${token}`);
      wsRef.current = ws;
      ws.onopen = () => {
        symbols.forEach(sym => ws.send(JSON.stringify({ type: 'subscribe', symbol: sym })));
      };
      ws.onmessage = (e) => {
        try {
          const payload = JSON.parse(e.data);
          if (payload.type === 'trade' && Array.isArray(payload.data)) {
            setTicks(prev => {
              const next = { ...prev };
              for (const t of payload.data) next[t.s] = t;
              return next;
            });
          }
        } catch {}
      };
      ws.onclose = () => {
        if (!alive) return;
        reconnectTimer = setTimeout(connect, 1500);
      };
      ws.onerror = () => {
        try { ws.close(); } catch {}
      };
    };

    connect();
    return () => {
      alive = false;
      try {
        symbols.forEach(sym => ws?.send(JSON.stringify({ type: 'unsubscribe', symbol: sym })));
      } catch {}
      try { ws?.close(); } catch {}
      if (reconnectTimer) clearTimeout(reconnectTimer);
    };
  }, [token, JSON.stringify(symbols)]);

  return ticks;
}
