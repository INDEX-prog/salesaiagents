import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-16 border-t border-surface-light">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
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
              <span className="font-display font-semibold text-lg">
                SalesAI<span className="text-accent">agents</span>
              </span>
            </Link>
            <p className="text-muted max-w-sm">
              Agents IA spécialisés pour équipes de vente B2B. 
              Automatisez vos relances, préparez vos meetings, closez plus vite.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Produit</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#solution" className="text-muted hover:text-foreground transition-colors">
                  Fonctionnalités
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-muted hover:text-foreground transition-colors">
                  Tarifs
                </Link>
              </li>
              <li>
                <a 
                  href="https://cal.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground transition-colors"
                >
                  Démo
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://cal.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground transition-colors"
                >
                  Réserver un appel
                </a>
              </li>
              <li>
                <a 
                  href="mailto:contact@salesaiagents.com"
                  className="text-muted hover:text-foreground transition-colors"
                >
                  contact@salesaiagents.com
                </a>
              </li>
              <li>
                <a 
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-surface-light flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} SalesAIagents. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="#" className="text-muted hover:text-foreground transition-colors">
              Mentions légales
            </Link>
            <Link href="#" className="text-muted hover:text-foreground transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
