import Image from 'next/image';

export default function Hero() {
  return (
    <section className="min-h-screen pt-20 flex items-center">
      <div className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div className="order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 bg-surface px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-sm text-muted">Pour équipes sales B2B SaaS</span>
          </div>
          
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-[3.5rem] leading-tight mb-6">
            Vos relances faites en{' '}
            <span className="text-accent">5 minutes</span>, pas 5 heures
          </h1>
          
          <p className="text-muted text-lg mb-8 max-w-xl leading-relaxed">
            Un agent IA qui rédige et envoie vos follow-ups HubSpot ou Salesforce pendant que vous closez.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://cal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-background font-semibold px-8 py-4 rounded-lg hover:bg-accent/90 transition-colors text-center"
            >
              Voir une démo live
            </a>
            <a
              href="#pricing"
              className="border border-surface-light text-foreground font-medium px-8 py-4 rounded-lg hover:bg-surface transition-colors text-center"
            >
              Voir les tarifs
            </a>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <Image
                  key={i}
                  src={`https://picsum.photos/seed/sales-lead-${i}/48/48`}
                  alt={`Client ${i}`}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full border-2 border-background object-cover"
                />
              ))}
            </div>
            <p className="text-sm text-muted">
              <span className="text-foreground font-medium">Utilisé par</span> des équipes de 10-50 commerciaux
            </p>
          </div>
        </div>

        {/* Right content - Demo preview */}
        <div className="order-1 lg:order-2 relative">
          <div className="relative rounded-2xl overflow-hidden border border-surface-light bg-surface p-2">
            <div className="aspect-video relative rounded-xl overflow-hidden bg-background">
              <Image
                src="https://picsum.photos/seed/sales-dashboard-ai/800/450"
                alt="SalesAIagents dashboard preview"
                width={800}
                height={450}
                className="w-full h-full object-cover"
                priority
              />
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-background/40">
                <a
                  href="https://cal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-20 h-20 bg-accent rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Voir la démo"
                >
                  <svg 
                    width="32" 
                    height="32" 
                    viewBox="0 0 24 24" 
                    fill="#0A1628"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="mt-3 px-2 pb-2">
              <p className="text-sm text-muted">Démo: Follow-up automatique post-meeting</p>
            </div>
          </div>
          
          {/* Floating stats card */}
          <div className="absolute -bottom-6 -left-6 bg-surface border border-surface-light rounded-xl p-4 hidden lg:block">
            <p className="text-2xl font-display font-bold text-accent">3h</p>
            <p className="text-sm text-muted">économisées / jour</p>
          </div>
        </div>
      </div>
    </section>
  );
}
