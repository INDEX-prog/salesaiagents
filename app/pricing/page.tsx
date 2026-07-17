import type { Metadata } from 'next';
import Header from '@/components/Header';
import Pricing from '@/components/Pricing';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Tarifs | SalesAIagents',
  description: 'Tarification simple pour vos agents IA de vente B2B. Commencez par un pilot de 14 jours.',
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Tarification simple
            </h1>
            <p className="text-muted text-lg max-w-xl mx-auto">
              Pas de surprises. Commencez par un pilot, convertissez si ça marche.
            </p>
          </div>
        </section>
        <Pricing />
        
        {/* FAQ Section */}
        <section className="py-16 max-w-3xl mx-auto px-6">
          <h2 className="font-display font-bold text-2xl mb-8 text-center">
            Questions fréquentes
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "Combien de temps pour déployer l'agent ?",
                a: "Setup initial en 2-3 heures. Agent opérationnel en moins d'une semaine."
              },
              {
                q: "Que se passe-t-il après le pilot ?",
                a: "Si les résultats sont là, on passe en mensuel. Sinon, aucun engagement."
              },
              {
                q: "L'agent remplace-t-il mes SDRs ?",
                a: "Non, il automatise les tâches répétitives pour que vos SDRs se concentrent sur les conversations à valeur."
              },
              {
                q: "Quels CRM sont supportés ?",
                a: "HubSpot et Salesforce en intégration native. Autres CRM sur demande."
              },
            ].map((faq, index) => (
              <div key={index} className="bg-surface rounded-xl p-6 border border-surface-light">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-muted">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
        
        <CTA />
      </main>
      <Footer />
    </>
  );
}
