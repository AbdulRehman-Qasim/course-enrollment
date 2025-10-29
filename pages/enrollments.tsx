import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function RemovedEnrollmentsPage() {
  const router = useRouter();
  useEffect(() => { router.replace('/'); }, [router]);
  return (
    <div className="card">
      <h2>Page Moved</h2>
      <p>This page has been replaced by the Expense Tracker. Use the navigation above.</p>
    </div>
  );
}