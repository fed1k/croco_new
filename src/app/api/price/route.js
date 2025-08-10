
import { NextResponse } from 'next/server';
export async function GET() {
  try {
    const res = await fetch('https://api.coinbase.com/v2/exchange-rates?currency=USDT');
    const data = await res.json();

    const rubPrice = data?.data?.rates?.RUB;

    if (!rubPrice) {
      return NextResponse.json({ error: 'Price not found' }, { status: 503 });
    }

    return NextResponse.json({ price: rubPrice });
  } catch (err) {
    console.error('Coinbase error:', err);
    return NextResponse.json({ error: 'Failed to fetch price' }, { status: 500 });
  }
}
