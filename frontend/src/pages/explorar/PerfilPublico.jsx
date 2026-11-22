import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { Compass, User } from "lucide-react"
import { useApiPublicos } from "@/services/publicos.service.js"

export default function PerfilPublico() {
  const { id } = useParams()
  const { obtenerPerfil, listarComandosPorUsuario } = useApiPublicos()
  const [perfil, setPerfil] = useState(null)
  const [comandos, setComandos] = useState([])
  const [estado, setEstado] = useState("loading")
  const [errorMensaje, setErrorMensaje] = useState("")

  useEffect(() => {
    let activo = true

    async function cargar() {
      setEstado("loading")
      setErrorMensaje("")
      try {
        const [datosPerfil, datosComandos] = await Promise.all([
          obtenerPerfil(id),
          listarComandosPorUsuario(id),
        ])
        if (!activo) return
        setPerfil(datosPerfil)
        setComandos(Array.isArray(datosComandos) ? datosComandos : [])
        setEstado("ready")
      } catch (error) {
        if (!activo) return
        setErrorMensaje(error.message || "No se pudo cargar el perfil.")
        setEstado("error")
      }
    }

    cargar()
    return () => {
      activo = false
    }
  }, [id])

  if (estado === "loading") {
    return (
      <p className="panel page-enter mx-auto w-full max-w-5xl px-4 py-3 text-sm text-muted-foreground">
        Cargando perfil...
      </p>
    )
  }

  if (estado === "error") {
    return (
      <section className="page-enter mx-auto w-full max-w-md">
        <div className="panel space-y-4 p-6">
          <p className="text-sm text-destructive">{errorMensaje}</p>
          <Link to="/explorar" className="back-link">
            Volver a explorar
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="page-enter mx-auto w-full max-w-5xl space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-md bg-accent text-accent-foreground">
            <User className="size-5" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h1 className="font-heading text-2xl font-semibold tracking-tight">
              {perfil.nombre}
            </h1>
            <p className="text-sm text-muted-foreground">
              Comandos públicos de esta persona.
            </p>
          </div>
        </div>
        <Link to="/explorar" className="back-link inline-flex items-center gap-1">
          <Compass className="size-4" aria-hidden="true" />
          Volver a explorar
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        {comandos.length === 0 ? (
          <div className="list-card flex flex-col items-start gap-2 text-sm text-muted-foreground">
            <Compass className="size-5 text-primary" aria-hidden="true" />
            <p>Esta persona todavía no publicó comandos.</p>
          </div>
        ) : (
          comandos.map((comando) => (
            <article key={comando.id} className="list-card flex flex-col gap-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-sm font-medium">
                  <Link
                    to={`/explorar/${comando.id}`}
                    className="hover:underline"
                  >
                    {comando.titulo}
                  </Link>
                </h2>
                <Link to={`/explorar/${comando.id}`} className="back-link">
                  Ver detalle
                </Link>
              </div>
              <div className="snippet">
                <pre className="m-0 overflow-x-auto whitespace-pre-wrap font-[inherit] text-[inherit]">
                  {comando.instruccion}
                </pre>
              </div>
              {comando.descripcion ? (
                <p className="text-sm text-muted-foreground">
                  {comando.descripcion}
                </p>
              ) : null}
            </article>
          ))
        )}
      </div>
    </section>
  )
}
