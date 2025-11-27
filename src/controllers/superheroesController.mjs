// Controlador para superhéroes
import {
    obtenerSuperheroePorId,
    obtenerTodosLosSuperheroes,
    buscarSuperheroesPorAtributo, 
    obtenerSuperheroesMayoresDe30,
    obtenerSuperheroesPorPoderes,
    crearNuevoSuperheroe,
    actualizarSuperheroe,
    eliminarSuperheroePorId,
    eliminarSuperheroePorNombre
}
    from '../services/superheroesService.mjs';
    

import { renderizarSuperheroe, renderizarListaSuperheroes }
    from '../views/responseView.mjs';

export async function obtenerSuperheroePorIdController(req, res) {
    try {
        const { id } = req.params;
        const superheroe = await obtenerSuperheroePorId(id);
        if (!superheroe) {
            return res.status(404).send({ mensaje: 'Superheroe no encontrado' });
        }

        res.render("editSuperhero", { superheroe, title: 'Editar Superheroe' });

        /* // En vez de enviar respuesta aquí, pasamos los datos al siguiente middleware
        req.superheroe = superheroe; */


       /* const superheroeFormateado = renderizarSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);*/

    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener el superheroe', error: error.message });
    }
}


export async function obtenerTodosLosSuperheroesController(req, res) {
    try {
        const superheroes = await obtenerTodosLosSuperheroes();
        const successMessage = req.session.successMessage;
        req.session.successMessage = null; // limpiar después de usar

        res.render('dashboard', { superheroes, successMessage, title: 'Superhéroes' });
        //const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        //res.status(200).json(superheroesFormateados);

    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener los superheroes', error: error.message });
    }
}


export async function buscarSuperheroesPorAtributoController(req, res) {
    try {
        const { atributo, valor } = req.params;
        const superheroes = await buscarSuperheroesPorAtributo(atributo, valor);
        if (superheroes.length === 0) {
            return res.status(404).send({ mensaje: 'No se encontraron superheroes con ese atributo' });
        }
        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al buscar los superheroes', error: error.message });
    }
}


export async function obtenerSuperheroesMayoresDe30Controller(req, res) {
    try {
        console.log('Controller: obtenerSuperheroesMayoresDe30Controller(req, res)');
        const superheroes = await obtenerSuperheroesMayoresDe30();
        if (superheroes.length === 0) {
            return res.status(404).send(
                { mensaje: 'No se encontraron superheroes mayores de 30 años' });
        }
        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener superheroes mayores de 30', error: error.message });
    }
}


export async function obtenerSuperheroesPorPoderesController(req, res) {
    try {
        console.log(req);
        const { valor } = req.params;
        const superheroes = await obtenerSuperheroesPorPoderes(valor);
        if (superheroes.length === 0) {
            return res.status(404).send({ mensaje: 'No se encontraron superhéroes con esos poderes' });
        }

        const superheroesFormateados = renderizarListasSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);

    } catch (error) {

        res.status(500).send({ mensaje: 'Error al obtener superhéroes con esos poderes', error: error.message });

    }
}


// Sprint 3 - Tp3:

export async function crearNuevoSuperheroeController(req, res) {
    try {

        const datos = req.body;

        const superheroeCreado = await crearNuevoSuperheroe(datos);
        if (!superheroeCreado) {
            return res.status(404).send({ mensaje: 'Superhéroe nuevo no encontrado' });
        }

        req.session.successMessage = '¡Superhéroe creado exitosamente!';
        res.redirect('/api/view/dashboard');

        //const superheroeFormateado = renderizarSuperheroe(superheroeCreado);
        //res.status(200).json(superheroeFormateado);

    } catch (error) {
        //res.status(500).send({ mensaje: 'Error al crear el nuevo superhéroe', error: error.message });
        res.render('dashboard', {
            errorMessage: 'Hubo un error al crear el superhéroe. Asegúrate de completar todos los campos correctamente.'
        });
    }

}

export async function actualizarSuperheroeController(req, res) {
    try {

        const { id } = req.params;
        const datosActualizar = req.body;

        console.log(id);
        console.log(typeof (id));
        const superheroeActualizado = await actualizarSuperheroe(id, datosActualizar);

        if (!superheroeActualizado) {
            return res.status(404).send({ mensaje: 'Superhéroe a actualizar no encontrado.' });
        }

        req.session.successMessage = '¡Superhéroe editado exitosamente!';
        res.redirect('/api/view/dashboard');

        /* 
        Tren - 5 vagones
        
        bagon 1              |    bagon 2                  |    bagon 3          |    bagon 4                    |     bagon 5
      ---------------------------------------------------------------------------------------------------------------------------
        routes               |    controllers              |    services         |    repository                 |     DB
        peticiones           |    capturar y respondemos   |    lógica           |    buscar, traer y devolver   |     datos
        ingresa lo que       |    ruta, body               |    operacion,       |    CRUD                       |    
        quiere el usuario    |                             |    conversiones     |                               |    

        */

    } catch (error) {
        res.status(500).send({ mensaje: 'Error al actualizar el superhéroe', error: error.message });
    }
}

export async function eliminarSuperheroePorIdController(req, res) {
    try {

        const { id } = req.params;

        const superheroeEliminado = await eliminarSuperheroePorId(id);
        if (!superheroeEliminado) {
            return res.status(404).send({ mensaje: 'Superhéroe a eliminar por ID no encontrado.' });
        }

        req.session.successMessage = '¡Superhéroe eliminado exitosamente!';
        res.status(200).end(); // Si solo quiero mandar un estádo como respuesta sin un msj

        //const superheroeFormateado = renderizarSuperheroe(superheroeEliminado);
        //res.status(200).json(superheroeFormateado);

    } catch (error) {
        res.status(500).send({ mensaje: 'Error al eliminar el superhéroe por ID', error: error.message });
    }
}

export async function eliminarSuperheroePorNombreController(req, res) {
    try {

        const { nombre } = req.params;

        const superheroeEliminado = await eliminarSuperheroePorNombre(nombre);
        if (!superheroeEliminado) {
            return res.status(404).send({ mensaje: 'Superhéroe a eliminar por nombre no encontrado.' });
        }

        const superheroeFormateado = renderizarSuperheroe(superheroeEliminado);
        res.status(200).json(superheroeFormateado);

    } catch (error) {
        res.status(500).send({ mensaje: 'Error al eliminar el superhéroe por nombre', error: error.message });
    }
}