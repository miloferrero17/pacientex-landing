import { Shield, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Subtle grid pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />

      <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pb-24 lg:pt-32">
        {/* Headline */}
        <h1 className="mx-auto max-w-3xl text-balance text-center text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {"Atendé por WhatsApp sin burnout y cobrando cada consulta."}
        </h1>

        {/* Sub-headline */}
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-center text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {"PX transforma el caos de mensajes en un flujo ordenado y transaccional. Delegá el triage inicial, automatizá la cobranza y decidí en segundos con el respaldo de la red pediátrica más grande de la región."}
        </p>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <Button
            size="lg"
            className="gap-2 rounded-full bg-primary px-8 py-6 text-base font-semibold text-primary-foreground shadow-lg transition-all hover:shadow-xl"
          >
            {"Profesionalizar mi consultorio"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Sovereignty box */}
        <div className="mx-auto mt-12 max-w-2xl">
          <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-5 shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {"Vos mantenés el mando absoluto."}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {"PX es tu infraestructura de soporte, no tu reemplazo. El sistema ordena, prioriza y sugiere, pero la validación y la decisión final son siempre tuyas."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
