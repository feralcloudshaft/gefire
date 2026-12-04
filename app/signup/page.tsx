// free signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from 'next';
import AuthForm from '@/components/auth';
import { social } from '@/lib/seo';
const title = 'Sign up – Start Your Trading Journal (Free Forever)';
const description = 'Create your TradeLogView account with Google or email. Import your broker or MT4/MT5 history and start journaling in minutes. Free forever, no card needed.';
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: '/signup' }, ...social(title, description, '/signup') };
export default function Page() { return <AuthForm mode="signup" />; }
