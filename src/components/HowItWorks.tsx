import { Card } from "@/components/ui/card";
import { Link2, UserPlus, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Link2,
    number: "01",
    title: "Conecta tus canales",
    description:
      "Vincula WhatsApp, Messenger e Instagram en minutos. Sin código, sin complicaciones.",
  },
  {
    icon: UserPlus,
    number: "02",
    title: "Asigna agentes",
    description:
      "Invita a tu equipo y configura permisos. Todos responden desde el mismo número.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Automatiza y escala",
    description:
      "Crea flujos automáticos, responde más rápido y cierra más ventas sin esfuerzo.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Empieza en <span className="text-gradient">3 pasos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Desde la configuración hasta la automatización en minutos
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="p-8 text-center hover:shadow-xl transition-all duration-300 border-border/50 h-full">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-5xl font-bold text-primary/20 mb-4">
                  {step.number}
                </div>
                <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </Card>

              {/* Connector arrow */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-primary/30"
                  >
                    <path
                      d="M5 12H19M19 12L12 5M19 12L12 19"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
