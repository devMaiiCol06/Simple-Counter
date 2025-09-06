document.addEventListener("DOMContentLoaded", () => {
    let countingAmount = 0; // Declarar contador inicial

    // Obtener elementos del DOM
    const counter = document.getElementById("counter"); // Contador
    const actionButtons = document.querySelectorAll(".btn"); // Botones de acciones
    const messageContainer = document.getElementById("message"); // Contenedor del mensaje

    
    // Por cada boton agregar el evento de 'click'
    actionButtons.forEach((button) => {
        button.addEventListener("click", () => {

            /*
            1. Limpiar el contenedor del mensaje
            2. Obtener el id del boton ejecutador del evento
            3. Comparar el id del boton y la cantidad del contador
            4. Actualizar el contador despues de cada evento ejecutado
            */
            messageContainer.textContent = "";
            const idButton = button.id;

            if (idButton == "decrease" && countingAmount > -10) {
                countingAmount -= 1;
            } else if (idButton == "increase" && countingAmount < 10) {
                countingAmount += 1;
            } else if (idButton == "reset") {
                countingAmount = 0;
            } else {
                messageContainer.textContent = "You have exceeded the limit";
            }
            counter.textContent = countingAmount;
        });
    });
});
