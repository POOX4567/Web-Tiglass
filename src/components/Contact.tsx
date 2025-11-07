import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { MessageCircle, Mail, Phone } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error("Por favor completa todos los campos requeridos");
      return;
    }

    // Create WhatsApp message
    const whatsappMessage = `Hola, soy ${formData.name}
      Email: ${formData.email}
      Teléfono: ${formData.phone}
      Mensaje: ${formData.message || "Solicito información sobre Tiglass"}`;

    // Open WhatsApp
    window.open(
      `https://wa.me/9993357236?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank"
    );

    toast.success("¡Redirigiendo a WhatsApp!");

    // Reset form
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">
            ¿Listo para <span className="text-gradient">empezar?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Déjanos tus datos y te contactamos para una demo personalizada
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8 border-border/50">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Nombre completo *
                </label>
                <Input
                  type="text"
                  placeholder="Juan Pérez"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email corporativo *
                </label>
                <Input
                  type="email"
                  placeholder="juan@empresa.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Teléfono *
                </label>
                <Input
                  type="tel"
                  placeholder="+52 123 456 7890"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Mensaje (opcional)
                </label>
                <Textarea
                  placeholder="Cuéntanos sobre tu negocio..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90"
                size="lg"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Contactar por WhatsApp
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Al enviar, aceptas que te contactemos por WhatsApp
              </p>
            </form>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">
                Otros canales de contacto
              </h3>
              <div className="space-y-4">
                <a
                  href="https://wa.me/9993357236"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg bg-card hover:bg-card/80 transition-colors border border-border/50"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">WhatsApp</div>
                    <div className="text-sm text-muted-foreground">
                      +52 999 335 7236
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:eduardo.paredes@tiglass.net"
                  className="flex items-center gap-4 p-4 rounded-lg bg-card hover:bg-card/80 transition-colors border border-border/50"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-sm text-muted-foreground">
                      eduardo.paredes@tiglass.net
                    </div>
                  </div>
                </a>

                <a
                  href="tel:+529993357236"
                  className="flex items-center gap-4 p-4 rounded-lg bg-card hover:bg-card/80 transition-colors border border-border/50"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">Teléfono</div>
                    <div className="text-sm text-muted-foreground">
                      +52 999 335 7236
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <Card className="p-6 bg-primary/5 border-primary/20">
              <h4 className="font-semibold mb-2">Respuesta en minutos</h4>
              <p className="text-sm text-muted-foreground">
                Nuestro equipo está disponible de lunes a viernes de 9:00 a
                18:00 hrs. Te responderemos lo más pronto posible.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
