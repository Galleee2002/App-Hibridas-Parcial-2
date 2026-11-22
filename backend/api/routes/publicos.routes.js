import { Router } from "express"
import * as publicosController from "../controllers/publicos.controller.js"
import { validarConsultarComandosPublicos } from "../../middlewares/publicos.validate.js"

const router = Router()

router.get(
    "/api/publicos/comandos",
    validarConsultarComandosPublicos,
    publicosController.listarComandosPublicos,
)
router.get("/api/publicos/comandos/:id", publicosController.obtenerComandoPublico)
router.get("/api/publicos/usuarios/:id", publicosController.obtenerPerfilPublico)
router.get(
    "/api/publicos/usuarios/:id/comandos",
    publicosController.listarComandosPublicosPorUsuario,
)

export default router
