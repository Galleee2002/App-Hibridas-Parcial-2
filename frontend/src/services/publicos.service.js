import { call } from "./api.service.js"

export function useApiPublicos() {
  return {
    listarComandos({ titulo } = {}) {
      const params = new URLSearchParams()
      if (titulo?.trim()) params.set("titulo", titulo.trim())
      const query = params.toString()
      return call(query ? "/api/publicos/comandos?" + query : "/api/publicos/comandos")
    },
    obtenerComando(id) {
      return call("/api/publicos/comandos/" + id)
    },
    obtenerPerfil(id) {
      return call("/api/publicos/usuarios/" + id)
    },
    listarComandosPorUsuario(id) {
      return call("/api/publicos/usuarios/" + id + "/comandos")
    },
  }
}
