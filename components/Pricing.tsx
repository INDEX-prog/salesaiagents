"use client";

import { useState } from 'react';

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  ctaLink: string;
  popular: boolean;
}

export default function Pricing() {
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const plans: PricingPlan[] = [
    {
      name: "Pilot",
      price: "€990",
      period: "14 jours",
      description: "Testez sur une équipe, un workflow. Résultats garantis.",
      features: [
        "1 workflow automatisé",
        "1 équipe (jusqu'à 10 users)",
        "Setup guidé inclus",
        "Support prioritaire",
        "Rapport de performance",
      ],
      cta: "Démarrer le pilot",
      ctaLink: "https://buy.stripe.com/test_pilot",
      popular: false,
    },
    {
      name: "Scale",
      price: "€1 490",
      period: "/mois",
      description: "Pour équipes de 10-50 commerciaux. Déploiement complet.",
      features: [
        "Workflows illimités",
        "Jusqu'à 50 users",
        "Intégration CRM complète",
        "Personnalisation des prompts",
        "Analytics avancés",
        "Account manager dédié",
      ],
      cta: "Réserver une démo",
      ctaLink: "https://cal.com",
      popular: true,
    },
  ];

  const handleClick = (planName: string) => {
    setIsLoading(planName);
    // Simulate loading then redirect
    setTimeout(() => {
      setIsLoading(null);
    }, 500);
  };

  return (
    <section id="pricing" className="py-24 bg-surface">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
            Simple et transparent
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Commencez par un pilot de 14 jours. Convertissez en mensuel si ça marche.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 ${
                plan.popular 
                  ? 'bg-background border-2 border-accent' 
                  : 'bg-background border border-surface-light'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-background text-sm font-semibold px-4 py-1 rounded-full">
                  Recommandé
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="font-display font-semibold text-xl mb-2">
                  {plan.name}
                </h3>
                <p className="text-muted text-sm">
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <span className="font-display font-bold text-4xl">
                  {plan.price}
                </span>
                <span className="text-muted ml-2">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <svg 
                      className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleClick(plan.name)}
                className={`block w-full text-center font-semibold py-4 rounded-xl transition-colors ${
                  plan.popular
                    ? 'bg-accent text-background hover:bg-accent/90'
                    : 'bg-surface-light text-foreground hover:bg-surface-light/80'
                }`}
              >
                {isLoading === plan.name ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Chargement...
                  </span>
                ) : (
                  plan.cta
                )}
              </a>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20 text-center">
          <p className="text-muted">
            Questions ? {' '}
            <a 
              href="https://cal.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Réservez 15 minutes
            </a>
            {' '} pour discuter de votre cas.
          </p>
        </div>
      </div>
    </section>
  );
}
