'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AssociationsPage() {
  return (
    <div className="min-h-screen py-20 flex items-center justify-center">
      <Link href="/associations" className="text-xl font-bold text-blue-600 hover:underline">
        Go to Associations
      </Link>
    </div>
  );
}
