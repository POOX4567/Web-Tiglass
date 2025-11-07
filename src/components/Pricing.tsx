import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Normal",
    price: "$2000",
    period: "/mes",
    description: "Para equipos en crecimiento",
    features: [
      "Incluye tu número a utilizar",
      "Agentes ilimitados",
      "Conversaciones ilimitadas",
      "Usuarios ilimitados",
      "Soporte prioritario",
      "Todos los canales incluidos",
      "API personalizada",
    ],
    cta: "Empezar ahora",
    popular: true,
  },
];

const Pricing = () => {
  const handlePlanClick = (planName: string) => {
    const message = `Hola, estoy interesado en el plan ${planName} de Tiglass`;
    window.open(
      `https://wa.me/9993357236?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Tu <span className="text-gradient">plan ideal</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Sin contratos largos. Cancela cuando quieras.
          </p>
        </div>

        <div className="flex justify-center max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`p-8 relative hover:shadow-2xl transition-all duration-300 w-full max-w-md ${
                plan.popular
                  ? "border-primary border-2 scale-105 shadow-xl"
                  : "border-border/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow-lg">
                    <Zap className="w-4 h-4" />
                    Más popular
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular
                    ? "bg-primary hover:bg-primary/90"
                    : "bg-secondary hover:bg-secondary/80"
                }`}
                onClick={() => handlePlanClick(plan.name)}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
