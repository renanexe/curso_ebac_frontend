$(document).ready(function () {

    $('#form-tarefa').on('submit', function (e) {
        e.preventDefault();

        const nomeDaTarefa = $('#nova-tarefa').val();
        const novoItem = $('<li></li>').text(nomeDaTarefa);

        $('#lista-tarefas').append(novoItem);
        $('#nova-tarefa').val('');
    });

    $('#lista-tarefas').on('click', 'li', function () {
        $(this).toggleClass('concluida');
    });

});
