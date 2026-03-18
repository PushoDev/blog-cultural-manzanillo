import { Check } from 'lucide-react';

const steps = [
  {
    title: 'Explora contenido',
    description:
      'Navega por artículos culturales organizados en categorías para encontrar lo que te interesa.',
  },
  {
    title: 'Crea tu post',
    description:
      'Comparte tus ideas y experiencias creando posts con imágenes, texto y etiquetas.',
  },
  {
    title: 'Conecta con la comunidad',
    description:
      'Déjalo público y permite que otros usuarios encuentren y comenten tu contenido.',
  },
];

export function HowItWorks() {
  return (
    <section className="bg-background py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-foreground">
            ¿Cómo funciona?
          </h2>
          <p className="mt-4 text-muted-foreground">
            CulturaViva es un espacio para crear y descubrir contenido cultural.
            Sigue estos pasos para empezar a publicar y compartir.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.title}
              className="rounded-lg border bg-card p-6 text-center shadow-sm"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
