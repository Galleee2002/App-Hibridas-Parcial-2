import { consultarComandosPublicosSchema } from "../schemas/comandos.js"

export async function validarConsultarComandosPublicos(req, res, next) {
    try {
        const query = await consultarComandosPublicosSchema.parseAsync(req.query)
        Object.defineProperty(req, "query", {
            value: query,
            writable: true,
            enumerable: true,
            configurable: true,
        })
        next()
    } catch (errors) {
        const messages = errors.issues.map((error) => `${error.path}: ${error.message}`)
        res.status(400).json(messages)
    }
}
