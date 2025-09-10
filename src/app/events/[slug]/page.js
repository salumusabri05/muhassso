'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function EventsPage() {
  return (
    <div className="min-h-screen py-20 flex items-center justify-center">
      <Link href="/events" className="text-xl font-bold text-blue-600 hover:underline">
        Go to Events
      </Link>
    </div>
  );
}
