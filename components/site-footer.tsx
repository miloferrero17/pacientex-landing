import { ShieldCheck } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-[#179468] text-white">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <p className="text-lg font-bold tracking-tight">
              {"Paciente X"}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              {"Infraestructura cognitiva para atención médica asincrónica. Socio de gestión de la relación médico-paciente."}
            </p>
          </div>

          {/* Legal compliance */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-white/70" />
              <p className="text-sm font-semibold text-white/90">
                {"Cumplimiento normativo"}
              </p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-white/60">
              {"PX cumple con la Ley 25.326 de Protección de Datos Personales. PX es un Software de Soporte a la Decisión Clínica (CDS). No sustituye el criterio médico profesional. La decisión final es siempre del profesional de salud."}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/20 pt-6">
          <p className="text-center text-xs text-white/50">
            {`© ${new Date().getFullYear()} Paciente X. Todos los derechos reservados.`}
          </p>
        </div>
      </div>
    </footer>
  )
}
