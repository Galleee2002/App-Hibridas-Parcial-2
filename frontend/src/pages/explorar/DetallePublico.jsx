import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { Check, Copy, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useApiPublicos } from "@/services/publicos.service.js"

export default function DetallePublico() {
  const { id } = useParams()
  const { obtenerComando } = useApiPublicos()
  const [comando, setComando] = useState(null)
  const [estado, setEstado] = useState("loading")
  const [errorMensaje, setErrorMensaje] = useState("")
  const [copiado, setCopiado] = useState(false)
  const [errorCopia, setErrorCopia] = useState(false)

  useEffect(() => {
    let activo = true

    async function cargar() {
      setEstado("loading")
      setErrorMensaje("")
      try {
        const datos = await obtenerComando(id)
        if (!activo) return
        setComando(datos)
        setEstado("ready")
      } catch (error) {
        if (!activo) return
        setErrorMensaje(error.message || "No se pudo cargar el comando.")
        setEstado("error")
      }
    }

    cargar()
    return () => {
      activo = false
    }
  }, [id])

  const handleCopiar = async () => {
    if (!comando?.instruccion) return
    setErrorCopia(false)
    try {
      await navigator.clipboard.writeText(comando.instruccion)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1500)
    } catch {
      setCopiado(false)
      setErrorCopia(true)
    }
  }

  if (estado === "loading") {
    return (
      <p className="panel page-enter mx-auto w-full max-w-md px-4 py-3 text-sm text-muted-foreground">
        Cargando comando...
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
    <section className="page-enter mx-auto w-full max-w-md">
      <div className="panel space-y-6 p-6">
        <div className="space-y-2">
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            {comando.titulo}
          </h1>
          {comando.autor ? (
            <Link
              to={`/u/${comando.autor.id}`}
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:underline"
            >
              <User className="size-4" aria-hidden="true" />
              {comando.autor.nombre}
            </Link>
          ) : null}
        </div>

        <div className="snippet flex items-start gap-2">
          <pre className="m-0 min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap font-[inherit] text-[inherit]">
            {comando.instruccion}
          </pre>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="shrink-0"
            onClick={handleCopiar}
          >
            {copiado ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {copiado ? "Copiado" : "Copiar"}
          </Button>
        </div>

        {comando.descripcion ? (
          <p className="text-sm text-muted-foreground">{comando.descripcion}</p>
        ) : null}

        {errorCopia ? (
          <p className="text-sm text-destructive">No se pudo copiar</p>
        ) : null}

        <Link to="/explorar" className="back-link">
          Volver a explorar
        </Link>
      </div>
    </section>
  )
}
