# Smart Money Radar — Netlify Ready (Realtime)

**Live nhất có thể**:
- **FX & Crypto**: WebSocket **Finnhub** (free token), auto-reconnect.
- **Macro & Charts**: **TradingView** widgets (DXY, ES1!, NQ1!, ZB1!, GOLD, OIL…).

## Cách chạy local
```bash
npm i
npm run dev
# http://localhost:3000
```
Tạo `.env.local`:
```
NEXT_PUBLIC_FINNHUB_KEY=YOUR_FINNHUB_WS_TOKEN
```

## Deploy Netlify (khuyến nghị)
- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Environment variables**: `NEXT_PUBLIC_FINNHUB_KEY`
- Netlify sẽ tự nhận Next.js (Build + Functions nếu cần).

## Ghi chú
- Token Finnhub sẽ ở client (phù hợp dashboard public). Muốn ẩn: proxy WS qua server.
- TradingView dùng iframe embed — realtime không cần API key.
