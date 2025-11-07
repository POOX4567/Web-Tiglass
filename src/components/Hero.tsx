import { Button } from "@/components/ui/button";
import { MessageCircle, Zap } from "lucide-react";
import dashboardMockup from "@/assets/DASHBOARD.png";

const Hero = () => {
  const handleConnectWhatsApp = () => {
    window.open(
      "https://wa.me/9993357236?text=Hola,%20quiero%20conectar%20mi%20WhatsApp%20con%20Tiglass",
      "_blank"
    );
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-1">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background -z-10" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div
        className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Zap className="w-4 h-4" />
              Centraliza tus conversaciones
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Unifica <span className="text-gradient">WhatsApp, Messenger</span>{" "}
              e Instagram
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed">
              Tiglass conecta WhatsApp, Messenger e Instagram para que tu equipo
              responda desde un mismo número, automatice y venda más.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handleConnectWhatsApp}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-glow transition-all"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Conectar mi WhatsApp
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={scrollToContact}
                className="border-2"
              >
                Solicitar Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8">
              <div>
                <div className="text-3xl font-bold text-primary">+50%</div>
                <div className="text-sm text-muted-foreground">
                  Más conversiones
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">-30%</div>
                <div className="text-sm text-muted-foreground">
                  Tiempo de respuesta
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">24/7</div>
                <div className="text-sm text-muted-foreground">
                  Automatización
                </div>
              </div>
            </div>
          </div>

          {/* Right mockup */}
          <div className="relative animate-fade-in animate-delay-300">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
              <img
                src={dashboardMockup}
                alt="Tiglasss Dashboard"
                className="w-full h-auto"
              />
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg animate-pulse-slow">
              <div className="text-xs font-medium">3 canales unificados</div>
            </div>
            <div
              className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground px-4 py-2 rounded-lg shadow-lg animate-pulse-slow"
              style={{ animationDelay: "1s" }}
            >
              <div className="text-xs font-medium">+100 chats activos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
