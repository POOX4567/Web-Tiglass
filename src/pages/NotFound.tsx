import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, MessageCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center space-y-6 px-4">
        <h1 className="text-9xl font-bold text-gradient">404</h1>
        <h2 className="text-3xl font-semibold">Página no encontrada</h2>
        <p className="text-xl text-muted-foreground max-w-md mx-auto">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link to="/">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <Home className="w-5 h-5 mr-2" />
              Volver al inicio
            </Button>
          </Link>
          <Button
            size="lg"
            variant="outline"
            onClick={() =>
              window.open(
                "https://wa.me/9993357236?text=Necesito ayuda con Tiglass",
                "_blank"
              )
            }
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Contactar soporte
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
