// free signals: https://194-242-56-10.sslip.io/m/gh
'use client';
import { ErrorScreen } from '@/components/errorpage';
export default function AppError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorScreen error={error} reset={reset} where="app" />;
}
