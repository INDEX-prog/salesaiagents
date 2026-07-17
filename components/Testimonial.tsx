import Image from 'next/image';

export default function Testimonial() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-surface rounded-3xl p-8 md:p-16 grid lg:grid-cols-5 gap-12 items-center">
          {/* Quote */}
          <div className="lg:col-span-3">
            <svg 
              className="w-12 h-12 text-accent/30 mb-6" 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16-.95.1-1.956.76-3.022.66-1.065 1.515-1.867 2.558-2.403L9.373 5c-.8.396-1.56.898-2.26 1.505-.71.607-1.34 1.305-1.9 2.094-.56.79-.98 1.64-1.26 2.544-.27.905-.39 1.848-.35 2.83.04.98.26 1.86.66 2.64.405.78.96 1.398 1.66 1.86.71.455 1.51.69 2.42.69.9 0 1.69-.237 2.38-.707.68-.47 1.22-1.107 1.6-1.907.39-.8.58-1.69.58-2.67l-.29-.122zm8.52 0c0-.88-.23-1.618-.69-2.217-.326-.42-.77-.695-1.327-.824-.56-.13-1.08-.14-1.54-.03-.16-.95.09-1.95.75-3.02.66-1.06 1.52-1.87 2.56-2.4L17.893 5c-.8.396-1.555.898-2.26 1.505-.708.607-1.34 1.305-1.894 2.094-.56.79-.98 1.64-1.26 2.544-.27.905-.395 1.848-.356 2.83.04.98.26 1.86.66 2.64.405.78.96 1.398 1.66 1.86.71.455 1.51.69 2.42.69.9 0 1.69-.237 2.38-.707.68-.47 1.218-1.107 1.598-1.907.39-.8.58-1.69.58-2.67l-.29-.122z" />
            </svg>
            <blockquote className="font-display text-2xl md:text-3xl font-medium leading-snug mb-8">
              Nos SDRs passaient 3h par jour sur les relances. Maintenant c&apos;est fait automatiquement 
              et les réponses ont doublé.
            </blockquote>
            <div className="flex items-center gap-4">
              <Image
                src="https://picsum.photos/seed/sales-director-portrait/64/64"
                alt="Directeur Commercial"
                width={56}
                height={56}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">Marc Dupont</p>
                <p className="text-muted text-sm">Head of Sales, TechScale SaaS</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-6">
            {[
              { value: "3h", label: "économisées / jour" },
              { value: "2x", label: "plus de réponses" },
              { value: "7j", label: "pour le déploiement" },
              { value: "98%", label: "de satisfaction" },
            ].map((stat, index) => (
              <div 
                key={index} 
                className="bg-background rounded-xl p-5 text-center border border-surface-light"
              >
                <p className="font-display font-bold text-3xl text-accent mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
