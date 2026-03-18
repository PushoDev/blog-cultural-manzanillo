import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'CulturaViva me ayudó a encontrar nuevas voces y compartir mis experiencias con una comunidad apasionada.',
    author: 'María García',
    role: 'Escritora',
  },
  {
    quote:
      'Es un espacio increíble para inspirarse y descubrir contenido cultural desde cualquier rincón.',
    author: 'Juan Pérez',
    role: 'Curador cultural',
  },
  {
    quote:
      'Subir mi primer post fue fácil y recibí comentarios muy valiosos.',
    author: 'Ana López',
    role: 'Estudiante de arte',
  },
];

export function Testimonials() {
  return (
    <section className="bg-background py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-foreground">
            Lo que dicen los usuarios
          </h2>
          <p className="mt-4 text-muted-foreground">
            Historias reales de personas que ya usan CulturaViva.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="rounded-lg border bg-card p-8 shadow-sm"
            >
              <div className="mb-4 text-primary">
                <Quote className="h-6 w-6" />
              </div>
              <p className="mb-6 text-sm text-muted-foreground">
                {testimonial.quote}
              </p>
              <div>
                <div className="text-base font-semibold text-foreground">
                  {testimonial.author}
                </div>
                <div className="text-sm text-muted-foreground">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
