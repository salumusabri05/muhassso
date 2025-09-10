'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ResourcesPage() {
  return (
    <div className="min-h-screen py-20 flex items-center justify-center">
      <Link href="/resources" className="text-xl font-bold text-blue-600 hover:underline">
        Go to Resources
      </Link>
    </div>
  );
}
