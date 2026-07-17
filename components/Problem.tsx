export default function Problem() {
  const problems = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      title: "Relances oubliées",
      description: "Vos commerciaux passent 2-3h par jour sur des follow-ups manuels. La moitié ne partent jamais.",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
      title: "Meetings mal préparés",
      description: "Pas le temps de rechercher chaque prospect. Vos calls manquent de contexte personnalisé.",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      ),
      title: "Pipeline qui stagne",
      description: "Les deals avancent lentement car personne ne relance au bon moment avec le bon message.",
    },
  ];

  return (
    <section id="problem" className="py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
            Vos SDRs perdent 60% de leur temps sur des tâches répétitives
          </h2>
          <p className="text-muted text-lg">
            Pendant ce temps, vos concurrents utilisent l&apos;IA pour répondre en 5 minutes.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-background border border-surface-light hover:border-accent/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center text-accent mb-5 group-hover:bg-accent/10 transition-colors">
                {problem.icon}
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">
                {problem.title}
              </h3>
              <p className="text-muted leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl bg-background border border-surface-light">
          {[
            { value: "71%", label: "des leads jamais relancés" },
            { value: "2h30", label: "perdues en admin/jour" },
            { value: "5x", label: "plus de réponses avec timing IA" },
            { value: "48h", label: "délai moyen de relance" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="font-display font-bold text-2xl md:text-3xl text-accent">
                {stat.value}
              </p>
              <p className="text-sm text-muted mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
