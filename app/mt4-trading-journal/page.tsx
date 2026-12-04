// free signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from 'next';
import { LandingPage } from '@/components/seopages';
import { landing } from '@/lib/landings';
import { social } from '@/lib/seo';

const l = landing('mt4-trading-journal')!;
export const metadata: Metadata = { title: { absolute: l.title }, description: l.desc, alternates: { canonical: '/mt4-trading-journal' }, ...social(l.title, l.desc, '/mt4-trading-journal') };
export default function Page() { return <LandingPage l={l} />; }
