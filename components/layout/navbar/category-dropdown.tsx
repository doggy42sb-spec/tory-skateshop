'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

interface Category {
  title: string;
  path: string;
}

interface CategoryDropdownProps {
  categories: Category[];
}

export function CategoryDropdown({ categories }: CategoryDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Trigger button */}
      <button
        className="flex items-center gap-1 text-xs font-bold uppercase tracking-[0.16em] text-zinc-200 hover:text-rose-500 transition-colors py-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>Categorías</span>
        <ChevronDownIcon
          className={`h-4 w-4 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute left-0 top-full w-60 rounded-sm bg-neutral-950 py-2 shadow-2xl border border-white/15 z-50">
          <div className="py-1">
            <Link
              href="/search"
              className="block px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-rose-400 hover:bg-white/5 hover:text-white border-b border-white/10 mb-1"
              onClick={() => setIsOpen(false)}
            >
              Ver todos los productos
            </Link>
            {categories.map((category) => (
              <Link
                key={category.path}
                href={category.path}
                className="block px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-200 hover:bg-white/5 hover:text-sky-400 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {category.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
