
$(document).ready(function () {
    // Cambiar color del texto de la lista
    $("#mi-lista li").css("color", "blue");

    // Agregar dinámicamente un cuarto elemento
    $("#mi-lista").append("<li>Elemento 4 (agregado dinámicamente)</li>");

    // Evento para ocultar/mostrar lista
    $("#btn-toggle").click(function () {
        const lista = $("#mi-lista");
        
        if (lista.is(":visible")) {
            lista.hide();
            $(this).text("Mostrar lista");
        } 
        else {
            lista.show();
            $(this).text("Ocultar lista");
        }
    });

    // Inicializar tooltip de Bootstrap
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    [...tooltipTriggerList].map(t => new bootstrap.Tooltip(t));
});
