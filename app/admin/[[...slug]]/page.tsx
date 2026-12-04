// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
'use client';
import { Suspense, use } from 'react';
import { AdminRouter } from '@/components/admin/router';

export default function AdminPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = use(params);
  return <Suspense><AdminRouter slug={slug} /></Suspense>;
}
