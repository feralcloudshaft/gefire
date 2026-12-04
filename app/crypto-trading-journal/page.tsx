// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from 'next';
import { LandingPage } from '@/components/seopages';
import { landing } from '@/lib/landings';
import { social } from '@/lib/seo';

const l = landing('crypto-trading-journal')!;
export const metadata: Metadata = { title: { absolute: l.title }, description: l.desc, alternates: { canonical: '/crypto-trading-journal' }, ...social(l.title, l.desc, '/crypto-trading-journal') };
export default function Page() { return <LandingPage l={l} />; }
