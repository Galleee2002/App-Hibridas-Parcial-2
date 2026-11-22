import * as publicosService from "../../services/publicos.services.js"

export async function listarComandosPublicos(req, res) {
    try {
        const comandos = await publicosService.listarComandosPublicos(req.query)
        res.status(200).json(comandos)
    } catch (error) {
        res.status(error.status || 500).json({ message: error.message || error })
    }
}

export async function obtenerComandoPublico(req, res) {
    try {
        const comando = await publicosService.obtenerComandoPublicoPorId(req.params.id)
        res.status(200).json(comando)
    } catch (error) {
        res.status(error.status || 500).json({ message: error.message || error })
    }
}

export async function obtenerPerfilPublico(req, res) {
    try {
        const perfil = await publicosService.obtenerPerfilPublico(req.params.id)
        res.status(200).json(perfil)
    } catch (error) {
        res.status(error.status || 500).json({ message: error.message || error })
    }
}

export async function listarComandosPublicosPorUsuario(req, res) {
    try {
        const comandos = await publicosService.listarComandosPublicosPorUsuario(req.params.id)
        res.status(200).json(comandos)
    } catch (error) {
        res.status(error.status || 500).json({ message: error.message || error })
    }
}
