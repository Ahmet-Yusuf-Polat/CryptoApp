const BINANCE_WS_URL = 'wss://stream.binance.com:9443/stream?streams=' +
  [
    'btcusdt@ticker',
    'ethusdt@ticker',
    'bnbusdt@ticker',
    'ltcusdt@ticker',
    'trxusdt@ticker',
    'solusdt@ticker'
  ].join('/');

let ws;

export function connectMarketStream(onData) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    console.log('⚠️ Zaten bağlı, tekrar bağlanmıyor...');
    return ws;
  }

  ws = new WebSocket(BINANCE_WS_URL);

  ws.onopen = () => {
    console.log('✅ WebSocket connected to Binance');
  };

  ws.onmessage = (event) => {
    try {
      const message = JSON.parse(event.data);
      if (message?.data) {
        const coin = {
          id: message.data.s,
          symbol: message.data.s.replace('USDT', ''),
          pair: 'USDT',
          price: parseFloat(message.data.c),
          change: Number(parseFloat(message.data.P).toFixed(2)),
          changeType: parseFloat(message.data.P) >= 0 ? 'positive' : 'negative',
          volume: parseFloat(message.data.v),
          topPrice: parseFloat(message.data.h),
          lowPrice: parseFloat(message.data.l),
          chartData: []
        };
        onData(coin);
      }
    } catch (err) {
      console.error('❌ WebSocket parse error:', err);
    }
  };

  ws.onerror = (error) => {
    console.error('❌ WebSocket error:', error.message);
  };

  ws.onclose = () => {
    console.log('⚠️ WebSocket closed, reconnecting in 5s...');
    setTimeout(() => connectMarketStream(onData), 5000);
  };

  return ws;
}
