import { CircleDollarSign, Handshake, TrendingUp } from "lucide-react"

const benefits = [
  {
    icon: CircleDollarSign,
    title: "Sin costos fijos",
    description:
      "Olvidate de las cuotas mensuales que pesan en los meses de poco movimiento.",
  },
  {
    icon: Handshake,
    title: "Cobro por consulta",
    description:
      "Solo cobramos una comisión de entre el 5% y el 10% sobre el valor de las consultas que el sistema gestiona efectivamente para vos.",
  },
  {
    icon: TrendingUp,
    title: "Alineación de incentivos",
    description:
      "Nuestro objetivo es que profesionalices tu WhatsApp y recuperes el valor de tu tiempo asincrónico.",
  },
]

export function PricingSection() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-14 text-center">
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">
            {"Modelo de negocio"}
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {"PX se paga solo."}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
            {"Nuestros incentivos están 100% alineados con los tuyos. Ganamos únicamente cuando vos ganás."}
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <div
                key={benefit.title}
                className="group rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
