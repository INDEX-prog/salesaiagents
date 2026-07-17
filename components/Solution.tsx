import Image from 'next/image';

export default function Solution() {
  const steps = [
    {
      number: "01",
      title: "Connectez votre CRM",
      description: "HubSpot ou Salesforce. 15 minutes de setup, pas besoin de dev.",
    },
    {
      number: "02",
      title: "Définissez vos triggers",
      description: "Post-meeting, no-show, deal stale depuis 7 jours... vous choisissez.",
    },
    {
      number: "03",
      title: "L'agent rédige et envoie",
      description: "Messages personnalisés basés sur le contexte du deal. Vous validez ou laissez faire.",
    },
  ];

  return (
    <section id="solution" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Intro */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <p className="text-accent font-medium mb-4">LA SOLUTION</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-6">
              Un agent IA dédié aux relances sales
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-8">
              Pas un chatbot générique. Un agent spécialisé qui comprend votre pipeline, vos deals et vos prospects. 
              Il rédige des follow-ups pertinents et les envoie au bon moment.
            </p>
            <ul className="space-y-4">
              {[
                "Intégré nativement à HubSpot et Salesforce",
                "Messages personnalisés avec contexte du deal",
                "Timing optimisé par l'IA",
                "Validation manuelle ou automatique",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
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
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <Image
              src="https://picsum.photos/seed/crm-integration-ai/600/500"
              alt="CRM Integration"
              width={600}
              height={500}
              className="rounded-2xl object-cover border border-surface-light"
            />
          </div>
        </div>

        {/* How it works */}
        <div className="bg-surface rounded-3xl p-8 md:p-12">
          <h3 className="font-display font-bold text-2xl md:text-3xl mb-12 text-center">
            Déployé en moins d&apos;une semaine
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-accent/50 to-transparent -translate-x-8" />
                )}
                <div className="text-5xl font-display font-bold text-accent/20 mb-4">
                  {step.number}
                </div>
                <h4 className="font-display font-semibold text-xl mb-2">
                  {step.title}
                </h4>
                <p className="text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Use case highlight */}
        <div className="mt-24 grid lg:grid-cols-5 gap-8 items-center">
          <div className="lg:col-span-2">
            <Image
              src="https://picsum.photos/seed/email-followup-ai/500/600"
              alt="Follow-up email automation"
              width={500}
              height={600}
              className="rounded-2xl object-cover border border-surface-light w-full"
            />
          </div>
          <div className="lg:col-span-3 lg:pl-8">
            <div className="inline-block bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              Use case principal
            </div>
            <h3 className="font-display font-bold text-2xl md:text-3xl mb-6">
              Follow-up post-meeting automatique
            </h3>
            <p className="text-muted text-lg mb-6 leading-relaxed">
              Après chaque call, l&apos;agent génère un récap personnalisé et planifie la relance optimale. 
              Fini les deals qui dorment faute de suivi.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { value: "2min", label: "pour générer le récap" },
                { value: "85%", label: "de réponses en plus" },
              ].map((stat, index) => (
                <div key={index} className="bg-surface rounded-xl p-4">
                  <p className="font-display font-bold text-2xl text-accent">{stat.value}</p>
                  <p className="text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
