// TASK 1: Configuración inicial del proyecto
// Este programa solicita el nombre y la edad del usuario
// y muestra un mensaje personalizado según su edad.

// TASK 2: Entrada de datos del usuario
const nombre = prompt("Digita tu nombre: ")
const edad = prompt("Digita tu edad: ")

// TASK 3: Validación de la edad
    if (isNaN(edad)) {
        console.error("Error: Por favor, ingresa una edad válida en números.")
    }

// TASK 4: Condicionales y mensajes dinámicos
    if (edad <18) {
    console.log(`Hola ${nombre}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`)

    } else {
        alert(`Hola ${nombre}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`)
    }
    

