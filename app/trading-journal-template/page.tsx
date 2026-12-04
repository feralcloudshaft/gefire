// free signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from 'next';
import { LandingPage } from '@/components/seopages';
import { landing } from '@/lib/landings';
import { social } from '@/lib/seo';

const l = landing('trading-journal-template')!;
export const metadata: Metadata = { title: { absolute: l.title }, description: l.desc, alternates: { canonical: '/trading-journal-template' }, ...social(l.title, l.desc, '/trading-journal-template') };
export default function Page() { return <LandingPage l={l} />; }
