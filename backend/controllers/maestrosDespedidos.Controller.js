import { Tabla, Tabla1 } from "../models/maestrosDespedidos.models.js";

Tabla.create({
    name : "Eliza",
    apepat : "Gamiño",
    age : 78,
    wage : 100,
    subject : "Programacion"
})

Tabla1.create({
    name : "Ele",
    apepat : "Azar",
    grade : 10
})


// Mandar a llamar al controlador en app.js
export const test = (() => {
    console.log("Funciona de puta madre el controlador")
})