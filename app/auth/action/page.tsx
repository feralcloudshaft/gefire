// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AuthAction } from '@/components/authaction';
export const metadata: Metadata = { title: 'Account', robots: { index: false, follow: false } };
export default function Page() { return <Suspense><AuthAction /></Suspense>; }
