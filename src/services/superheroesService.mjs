// Servicios de SuperHero
import SuperHeroRepository from '../repositories/SuperHeroRepository.mjs';

export async function obtenerSuperheroePorId(id) {
    return await SuperHeroRepository.obtenerPorId(id);
}

export async function obtenerTodosLosSuperheroes() {
    return await SuperHeroRepository.obtenerTodos();
}

export async function buscarSuperheroesPorAtributo(atributo, valor) {
    return await SuperHeroRepository.buscarPorAtributo(atributo, valor);
}

export async function obtenerSuperheroesMayoresDe30() {
    console.log('Service: obtenerSuperheroesMayoresDe30()')
    return await SuperHeroRepository.obtenerMayoresDe30();
}

export async function obtenerSuperheroesPorPoderes(valor) {
    return await SuperHeroRepository.obtenerPorPoderes(valor);
}

// Sprint 3 - Tp2:

//    Crear Nuevo superHeroe    //
export async function crearNuevoSuperheroe(datosNuevoSuperheroe) {
    return await SuperHeroRepository.crearSuperheroe(datosNuevoSuperheroe);
}

//    Actualizar superHeroe    //
export async function actualizarSuperheroe(id, datosActualizarSuperheroe) {
    return await SuperHeroRepository.actualizarHeroe(id, datosActualizarSuperheroe);
}

//    Eliminar superHeroe por ID     //
export async function eliminarSuperheroePorId(id) {
    return await SuperHeroRepository.eliminarPorId(id);
}

//    Eliminar superHeroe por Nombre    //
export async function eliminarSuperheroePorNombre(nombre) {
    return await SuperHeroRepository.eliminarPorNombre(nombre);
}