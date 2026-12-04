// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from 'next';
import { LandingPage } from '@/components/seopages';
import { landing } from '@/lib/landings';
import { social } from '@/lib/seo';

const l = landing('prop-firm-trading-journal')!;
export const metadata: Metadata = { title: { absolute: l.title }, description: l.desc, alternates: { canonical: '/prop-firm-trading-journal' }, ...social(l.title, l.desc, '/prop-firm-trading-journal') };
export default function Page() { return <LandingPage l={l} />; }
