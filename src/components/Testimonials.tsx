import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "María González",
    role: "Gerente de Ventas",
    company: "TechStore",
    content:
      "Desde que usamos Tiglass, nuestro tiempo de respuesta bajó 40%. Los clientes están más satisfechos y cerramos más ventas.",
    rating: 5,
    avatar: "MG",
  },
  {
    name: "Carlos Ramírez",
    role: "CEO",
    company: "EcomPlus",
    content:
      "Increíble poder gestionar WhatsApp, Instagram y Messenger desde un solo lugar. Mi equipo ahora es mucho más eficiente.",
    rating: 5,
    avatar: "CR",
  },
  {
    name: "Laura Méndez",
    role: "Atención al Cliente",
    company: "ServiTech",
    content:
      "Las automatizaciones nos ahorraron horas de trabajo repetitivo. Ahora podemos enfocarnos en lo importante: nuestros clientes.",
    rating: 5,
    avatar: "LM",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Empresas que ya{" "}
            <span className="text-gradient">confían en nosotros</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Más de 10 negocios mejorando su atención cada día
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-300 border-border/50"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role} · {testimonial.company}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
