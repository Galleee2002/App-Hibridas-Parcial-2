import { MongoClient, ObjectId } from "mongodb"

const client = new MongoClient(process.env.MONGODB_URI)
const db = client.db(process.env.MONGODB_DB)

function crearError(mensaje, status) {
    const error = new Error(mensaje)
    error.status = status
    return error
}

function convertirId(id, mensaje = "No encontrado") {
    if (!ObjectId.isValid(id)) {
        throw crearError(mensaje, 404)
    }
    return new ObjectId(id)
}

function escaparRegex(texto) {
    return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function mapearAutor(documento) {
    return {
        id: documento._id.toString(),
        nombre: documento.nombre,
    }
}

function convertirComandoPublico(documento, autor) {
    return {
        id: documento._id.toString(),
        titulo: documento.titulo,
        instruccion: documento.instruccion,
        descripcion: documento.descripcion,
        categoriaId: documento.categoriaId.toString(),
        autor,
    }
}

async function mapaAutores(documentos) {
    const idsUnicos = [
        ...new Set(
            documentos
                .map((documento) => documento.usuarioId?.toString())
                .filter(Boolean),
        ),
    ]

    if (idsUnicos.length === 0) {
        return {}
    }

    const usuarios = await db.collection("usuarios")
        .find({ _id: { $in: idsUnicos.map((id) => new ObjectId(id)) } })
        .project({ nombre: 1 })
        .toArray()

    const mapa = {}
    for (const usuario of usuarios) {
        mapa[usuario._id.toString()] = mapearAutor(usuario)
    }
    return mapa
}

export async function listarComandosPublicos(filtros = {}) {
    const filtro = { publico: true }

    if (filtros.titulo) {
        filtro.titulo = {
            $regex: escaparRegex(filtros.titulo),
            $options: "i",
        }
    }

    const documentos = await db.collection("comandos")
        .find(filtro)
        .toArray()

    const autores = await mapaAutores(documentos)

    return documentos.map((documento) => {
        const autor = autores[documento.usuarioId.toString()] || {
            id: documento.usuarioId.toString(),
            nombre: "Usuario",
        }
        return convertirComandoPublico(documento, autor)
    })
}

export async function obtenerComandoPublicoPorId(id) {
    const comandoId = convertirId(id, "Comando no encontrado")
    const documento = await db.collection("comandos").findOne({
        _id: comandoId,
        publico: true,
    })

    if (!documento) {
        throw crearError("Comando no encontrado", 404)
    }

    const usuario = await db.collection("usuarios").findOne(
        { _id: documento.usuarioId },
        { projection: { nombre: 1 } },
    )

    const autor = usuario
        ? mapearAutor(usuario)
        : { id: documento.usuarioId.toString(), nombre: "Usuario" }

    return convertirComandoPublico(documento, autor)
}

export async function obtenerPerfilPublico(id) {
    const usuarioId = convertirId(id, "Usuario no encontrado")
    const usuario = await db.collection("usuarios").findOne(
        { _id: usuarioId },
        { projection: { nombre: 1 } },
    )

    if (!usuario) {
        throw crearError("Usuario no encontrado", 404)
    }

    return mapearAutor(usuario)
}

export async function listarComandosPublicosPorUsuario(id) {
    const usuarioId = convertirId(id, "Usuario no encontrado")
    const usuario = await db.collection("usuarios").findOne(
        { _id: usuarioId },
        { projection: { nombre: 1 } },
    )

    if (!usuario) {
        throw crearError("Usuario no encontrado", 404)
    }

    const autor = mapearAutor(usuario)
    const documentos = await db.collection("comandos")
        .find({ usuarioId, publico: true })
        .toArray()

    return documentos.map((documento) => convertirComandoPublico(documento, autor))
}
