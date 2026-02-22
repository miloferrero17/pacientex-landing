import {
  Stethoscope,
  CreditCard,
  BrainCircuit,
  FileCheck2,
} from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Triage Clínico con Empatía",
    icon: Stethoscope,
    text: "La familia escribe por WhatsApp a cualquier hora porque su hijo tiene fiebre. El sistema detecta automáticamente la gravedad del cuadro, sin que vos tengas que tocar tu celular.",
    value:
      "Eliminás el abismo de silencio mientras descansás. PX asegura que cada consulta sea atendida de inmediato, filtrando los casos críticos y derivando a los pacientes urgentes a la guardia presencial de forma automática.",
  },
  {
    number: "02",
    title: "Cobranza Automatizada",
    icon: CreditCard,
    text: "Antes de que te llegue la consulta, PX gestiona lo administrativo. Le pide a la familia el token de su cobertura médica o el comprobante de pago particular.",
    value:
      "Delegás la fobia al cobro. PX asegura que cada atención sea facturada sin que vos tengas que pedir el dinero.",
  },
  {
    number: "03",
    title: "Decisión Médica Optimizada",
    icon: BrainCircuit,
    text: "Abrís tu portal web desde la computadora, sin tocar WhatsApp ni tu celular. Recibís un resumen médico estructurado sin audios. Visualizás síntomas, antecedentes y una sugerencia basada en la evidencia empírica de toda la red.",
    value:
      "Reducción drástica de la carga cognitiva. Trabajás desde un entorno profesional, no desde la pantalla del celular. El sistema te asiste con protocolos validados por miles de colegas mientras mantenés tu autonomía absoluta.",
  },
  {
    number: "04",
    title: "Cierre con Respaldo Legal",
    icon: FileCheck2,
    text: "Validás la respuesta desde el portal y PX se la envía a la familia vía WhatsApp automáticamente. El sistema genera la receta o derivación con un QR transaccional. Vos nunca necesitás abrir WhatsApp.",
    value:
      "Todo queda registrado en un log de auditoría inalterable. Tenés trazabilidad total de que la decisión final fue tuya para proteger tu matrícula profesional.",
  },
]

export function ProcessFlow() {
  return (
    <section className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">
            {"El Camino Feliz"}
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {"De mensaje a resolución en 4 pasos"}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
            {"Un flujo diseñado para que vos decidas, no para que administres."}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop) */}
          <div className="absolute left-8 top-0 hidden h-full w-px bg-border lg:left-1/2 lg:block" />

          <div className="flex flex-col gap-12 lg:gap-16">
            {steps.map((step, idx) => {
              const Icon = step.icon
              const isEven = idx % 2 === 0

              return (
                <div key={step.number} className="relative">
                  {/* Desktop layout */}
                  <div className="hidden lg:grid lg:grid-cols-2 lg:gap-12">
                    {/* Left column */}
                    <div
                      className={`${isEven ? "pr-12 text-right" : "order-2 pl-12"}`}
                    >
                      <div
                        className={`flex items-center gap-3 ${isEven ? "justify-end" : "justify-start"}`}
                      >
                        {isEven && (
                          <h3 className="text-xl font-bold text-foreground">
                            {step.title}
                          </h3>
                        )}
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        {!isEven && (
                          <h3 className="text-xl font-bold text-foreground">
                            {step.title}
                          </h3>
                        )}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                        {step.text}
                      </p>
                    </div>

                    {/* Right column */}
                    <div
                      className={`${isEven ? "order-2 pl-12" : "pr-12 text-right"}`}
                    >
                      <div className="rounded-lg border border-border bg-secondary/50 p-5">
                        <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                          {"Valor"}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-foreground">
                          {step.value}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-1/2 top-3 z-10 hidden -translate-x-1/2 lg:block">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-card text-xs font-bold text-primary">
                      {step.number}
                    </div>
                  </div>

                  {/* Mobile layout */}
                  <div className="lg:hidden">
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-card text-xs font-bold text-primary">
                          {step.number}
                        </div>
                        {idx < steps.length - 1 && (
                          <div className="mt-2 h-full w-px bg-border" />
                        )}
                      </div>
                      <div className="flex-1 pb-2">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-lg font-bold text-foreground">
                            {step.title}
                          </h3>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {step.text}
                        </p>
                        <div className="mt-4 rounded-lg border border-border bg-secondary/50 p-4">
                          <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                            {"Valor"}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                            {step.value}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
