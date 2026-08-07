'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { auth } from '../../lib/firebase/client';
import CartBadge from './CartBadge';

export function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    return auth.onAuthStateChanged((u) => {
      setUser(u);
    });
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full glassmorphism border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-black tracking-tight text-brand-red group-hover:scale-[1.03] transition-transform">
                بضائع<span className="text-brand-lime">.</span>
              </span>
            </Link>
          </div>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-md relative hidden sm:block">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن منتجات، علامات تجارية..."
                className="w-full bg-neutral-100 dark:bg-neutral-800 border border-transparent focus:border-brand-red rounded-xl py-2 pl-4 pr-10 text-sm text-foreground placeholder-neutral-400 focus:outline-none transition-all"
              />
              <button type="submit" className="absolute left-3 top-2.5 text-neutral-400 hover:text-brand-red transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </form>

          {/* Nav items */}
          <div className="flex items-center gap-4">
            {/* Mobile search button */}
            <Link href="/search" className="sm:hidden p-2 text-foreground hover:text-brand-red transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </Link>

            {/* Cart Link */}
            <Link href="/cart" className="relative p-2 text-foreground hover:text-brand-red transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <CartBadge />
            </Link>

            {/* User Profile / Login */}
            {user ? (
              <Link href="/profile" className="flex items-center gap-2 border border-border bg-card hover:bg-neutral-light dark:hover:bg-neutral-dark rounded-xl px-3 py-1.5 transition-all">
                <div className="w-6 h-6 bg-brand-red rounded-full flex items-center justify-center text-white text-xs font-bold font-mono">
                  {user.phoneNumber?.slice(-2) || 'ب'}
                </div>
                <span className="text-xs font-bold hidden md:inline text-foreground">حسابي</span>
              </Link>
            ) : (
              <Link href="/checkout" className="bg-brand-red text-white hover:bg-brand-red-dark px-4 py-2 rounded-xl text-xs font-bold shadow-md hover:shadow-brand-red/20 transition-all">
                تسجيل الدخول
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
