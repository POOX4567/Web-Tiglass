import { Card } from "@/components/ui/card";
import { MessageSquare, Users, Zap, BarChart3 } from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Unificación de canales",
    description:
      "Conecta WhatsApp, Messenger e Instagram en una sola bandeja. Sin cambiar de app, sin perder mensajes.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Users,
    title: "Múltiples agentes",
    description:
      "Varios agentes pueden atender desde el mismo número de WhatsApp. Asigna conversaciones y mejora la eficiencia.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Zap,
    title: "Historial completo de conversaciones",
    description:
      "Accede al historial de chats con cada cliente en cualquier momento. Consulta mensajes anteriores y da continuidad a las conversaciones sin perder contexto.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: BarChart3,
    title: "Control y soporte de agentes",
    description:
      "Supervisa qué agente responde cada mensaje, gestiona permisos y ofrece soporte en tiempo real para mantener la atención al cliente siempre al máximo nivel.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Todo lo que necesitas para{" "}
            <span className="text-gradient">centralizar</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Potencia tu atención al cliente con herramientas diseñadas para equipos que quieren crecer
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50"
            >
              <div
                className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4`}
              >
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
