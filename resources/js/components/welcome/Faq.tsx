type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: '¿Necesito una cuenta para crear posts?',
    answer:
      'Sí. Necesitas registrarte e iniciar sesión para poder crear, editar o eliminar tus posts.',
  },
  {
    question: '¿Puedo editar un post después de publicarlo?',
    answer:
      'Claro. Solo ve a "Mis Posts" y selecciona editar en el post que quieras actualizar.',
  },
  {
    question: '¿Cómo se organizan los posts por categorías?',
    answer:
      'Cada post se asigna a una categoría, y puedes filtrar el contenido desde la barra de categorías.',
  },
];

export function Faq() {
  return (
    <section className="bg-muted/40 py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-foreground">FAQs</h2>
          <p className="mt-4 text-muted-foreground">
            Preguntas frecuentes para ayudarte a comenzar rápidamente.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-lg border bg-card p-6 shadow-sm"
            >
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {faq.question}
              </h3>
              <p className="text-sm text-muted-foreground">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
