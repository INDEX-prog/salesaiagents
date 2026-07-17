"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-surface-light">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="#0A1628" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="font-display font-semibold text-lg text-foreground">
            SalesAI<span className="text-accent">agents</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#problem" className="text-muted hover:text-foreground transition-colors text-sm">
            Le problème
          </Link>
          <Link href="#solution" className="text-muted hover:text-foreground transition-colors text-sm">
            Solution
          </Link>
          <Link href="#pricing" className="text-muted hover:text-foreground transition-colors text-sm">
            Tarifs
          </Link>
          <a
            href="https://cal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-background font-semibold px-5 py-2.5 rounded-lg hover:bg-accent/90 transition-colors text-sm"
          >
            Réserver un appel
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-foreground"
          aria-label="Toggle menu"
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round"
          >
            {mobileMenuOpen ? (
              <>
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </>
            ) : (
              <>
                <path d="M3 12h18" />
                <path d="M3 6h18" />
                <path d="M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-t border-surface-light">
          <div className="px-6 py-4 flex flex-col gap-4">
            <Link 
              href="#problem" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-muted hover:text-foreground transition-colors"
            >
              Le problème
            </Link>
            <Link 
              href="#solution" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-muted hover:text-foreground transition-colors"
            >
              Solution
            </Link>
            <Link 
              href="#pricing" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-muted hover:text-foreground transition-colors"
            >
              Tarifs
            </Link>
            <a
              href="https://cal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-background font-semibold px-5 py-3 rounded-lg text-center"
            >
              Réserver un appel
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
