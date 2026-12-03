import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { CreditoCgs } from "@/components/credito-cgs";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: `Ingresar — ${BRAND.appName}` }] }),
  component: LoginPage,
});

/**
 * El staff ya no tiene login propio acá — un solo login (Bitiando) para todo
 * el equipo. Esta pantalla solo redirige, y deja a mano el acceso al portal
 * de clientes (que sí conserva su login propio, sin SSO).
 */
function LoginPage() {
  const bitiandoUrl = import.meta.env.VITE_BITIANDO_URL ?? "http://localhost:3000";
  // window no existe durante el render en el servidor (SSR real con el preset
  // node-server de Nitro) — el valor real solo importa una vez hidratado en
  // el cliente, cuando este componente se re-evalúa con window ya disponible.
  const origin = typeof window !== "undefined" ? window.location.origin : bitiandoUrl;
  const bitiandoLoginUrl = `${bitiandoUrl}/login?next=${encodeURIComponent(origin + "/")}`;

  useEffect(() => {
    const t = setTimeout(() => {
      window.location.href = bitiandoLoginUrl;
    }, 800);
    return () => clearTimeout(t);
  }, [bitiandoLoginUrl]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative grid min-h-screen lg:grid-cols-2">
        {/* Brand panel */}
        <div className="hidden flex-col justify-between border-r p-10 cgs-panel lg:flex">
          <div className="flex items-center gap-2">
            <img src="/assets/brand/cgs-icon.png" alt="CGSolutions" className="h-10 w-auto" />
            <div className="flex items-center">
              <div className="text-2xl font-bold tracking-tight">{BRAND.companyName}</div>
            </div>
          </div>
          <div className="space-y-4">
            <h1 className="cgs-grad-text text-4xl font-semibold leading-tight">
              {BRAND.appName}
            </h1>
            <p className="max-w-md text-sm text-muted-foreground">
              {BRAND.slogan}
            </p>
            <div className="grid max-w-md grid-cols-3 gap-3 pt-4">
              {["Hosting", "Dominios", "Cobranza", "Soporte", "Tareas", "Avisos"].map((t) => (
                <div
                  key={t}
                  className="rounded-lg border border-border/60 bg-card/30 px-3 py-2 text-center text-xs text-muted-foreground"
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div className="text-[11px] text-muted-foreground">
            {BRAND.messages.copyright} · v{BRAND.version}
          </div>
        </div>

        {/* Redirect */}
        <div className="flex items-center justify-center p-6">
          <div className="w-full max-w-sm space-y-6 cgs-card rounded-2xl border bg-card p-8 text-center">
            <div className="space-y-1 text-center lg:hidden">
              <img src="/assets/brand/cgs-icon.png" alt="CGSolutions" className="mx-auto h-10 w-auto" />
              <div className="pt-1 text-sm font-semibold">CGSolutions</div>
            </div>

            <div className="flex justify-center text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xl font-semibold tracking-tight">Redirigiendo…</h2>
              <p className="text-xs text-muted-foreground">
                El equipo ingresa con la cuenta única de Bitiando.
              </p>
            </div>

            <a
              href={bitiandoLoginUrl}
              className="inline-flex items-center justify-center gap-2 text-sm text-primary hover:underline"
            >
              Continuar ahora <ArrowRight className="h-4 w-4" />
            </a>

            <div className="border-t border-border/60 pt-4 text-center text-[11px] text-muted-foreground">
              ¿Sos cliente?{" "}
              <Link to="/portal" className="text-primary hover:underline">
                Acceder al portal del cliente
              </Link>
            </div>
            <CreditoCgs className="border-t pt-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
