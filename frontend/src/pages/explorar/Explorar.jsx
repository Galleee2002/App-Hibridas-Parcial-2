import { useEffect, useState } from "react"
import { Link } from "react-router"
import { Compass, Search, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useApiPublicos } from "@/services/publicos.service.js"

export default function Explorar() {
  const { listarComandos } = useApiPublicos()
  const [comandos, setComandos] = useState([])
  const [tituloInput, setTituloInput] = useState("")
  const [titulo, setTitulo] = useState("")
  const [estado, setEstado] = useState("loading")
  const [errorMensaje, setErrorMensaje] = useState("")

  useEffect(() => {
    let activo = true

    async function cargar() {
      setEstado("loading")
      setErrorMensaje("")
      try {
        const datos = await listarComandos({ titulo })
        if (!activo) return
        setComandos(Array.isArray(datos) ? datos : [])
        setEstado("ready")
      } catch (error) {
        if (!activo) return
        setErrorMensaje(error.message || "No se pudieron cargar los comandos públicos.")
        setEstado("error")
      }
    }

    cargar()
    return () => {
      activo = false
    }
  }, [titulo])

  const handleBuscar = (evento) => {
    evento.preventDefault()
    setTitulo(tituloInput.trim())
  }

  const handleLimpiar = () => {
    setTituloInput("")
    setTitulo("")
  }

  let contenido
  switch (estado) {
    case "loading":
      contenido = (
        <p className="list-card text-sm text-muted-foreground">
          Cargando comandos públicos...
        </p>
      )
      break
    case "ready":
      if (comandos.length === 0) {
        contenido = (
          <div className="list-card flex flex-col items-start gap-2 text-sm text-muted-foreground">
            <Compass className="size-5 text-primary" aria-hidden="true" />
            <p>
              {titulo
                ? "No hay comandos públicos que coincidan con tu búsqueda."
                : "Todavía no hay comandos públicos para explorar."}
            </p>
            {titulo ? (
              <button type="button" onClick={handleLimpiar} className="back-link">
                Limpiar búsqueda
              </button>
            ) : null}
          </div>
        )
      } else {
        contenido = comandos.map((comando) => (
          <article key={comando.id} className="list-card flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-2">
                <h2 className="text-sm font-medium">
                  <Link
                    to={`/explorar/${comando.id}`}
                    className="hover:underline"
                  >
                    {comando.titulo}
                  </Link>
                </h2>
                {comando.autor ? (
                  <Link
                    to={`/u/${comando.autor.id}`}
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:underline"
                  >
                    <User className="size-3" aria-hidden="true" />
                    {comando.autor.nombre}
                  </Link>
                ) : null}
              </div>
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
              <p className="text-sm text-muted-foreground">{comando.descripcion}</p>
            ) : null}
          </article>
        ))
      }
      break
    default:
      contenido = <p className="list-card text-sm text-destructive">{errorMensaje}</p>
      break
  }

  return (
    <section className="page-enter mx-auto w-full max-w-5xl space-y-6">
      <div className="space-y-1">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Explorar
        </h1>
        <p className="text-sm text-muted-foreground">
          Comandos que otras personas marcaron como públicos.
        </p>
      </div>

      <form
        onSubmit={handleBuscar}
        className="panel flex flex-wrap items-end gap-3 p-4"
      >
        <div className="min-w-[12rem] flex-1 space-y-1">
          <label htmlFor="explorar-titulo" className="block text-sm font-medium">
            Título
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id="explorar-titulo"
              type="text"
              value={tituloInput}
              onChange={(evento) => setTituloInput(evento.target.value)}
              className="field field-icon"
              placeholder="Buscar por título"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="submit">
            <Search aria-hidden="true" />
            Buscar
          </Button>
          {titulo ? (
            <Button type="button" variant="outline" onClick={handleLimpiar}>
              Limpiar
            </Button>
          ) : null}
        </div>
      </form>

      <div className="flex flex-col gap-3">{contenido}</div>
    </section>
  )
}
