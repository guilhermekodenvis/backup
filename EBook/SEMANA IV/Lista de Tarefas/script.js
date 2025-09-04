// Iniciamos a nossa rotina apenas após que finalizar o carregamento da página.
window.onload = function () {
  // Buscamos o formulário para salvar observar o evento de submit
  var formTask = document.getElementById("formTask");

  formTask.onsubmit = function (event) {
    event.preventDefault();

    var formData = new FormData(event.target);

    var taskText = formData.get("task");

    // Aqui verificamos se task existe e se tem algum texto dentro dela.
    // Se taskText estiver vazio, então alertaremos o usuário e sairemos da rotina (função).
    if (!taskText) {
      alert("Escreva uma tarefa para salvar.");

      // Sem o return, a rotina iria executar até a última linha.
      return;
    }

    // Utilizamos o método createElement para criar uma <div>, um <p> e um <button>
    var divTaskContainerHtmlElement = document.createElement("div");
    var pTaskDescriptionHtmlElement = document.createElement("p");
    var buttonFinishTaskHtmlElement = document.createElement("button");

    // Adicionamos textos ao <p> e ao <button>
    // O elemento <p> será responsável por ter o texto escrito pelo usuário ao cadastrar uma tarefa nova.
    pTaskDescriptionHtmlElement.textContent = taskText;
    buttonFinishTaskHtmlElement.textContent = "Concluir";

    // Utilizando o método onclick, fazemos com que o botão tenha a ação de apagar o elemento caso o usuário tenha finalizado a atividade
    buttonFinishTaskHtmlElement.onclick = function () {
      // Chamamos a função remove para excluir o elemento do documento
      divTaskContainerHtmlElement.remove();
    };

    // Por fim, colocamos <p> e <button> dentro do container <div>
    divTaskContainerHtmlElement.appendChild(pTaskDescriptionHtmlElement);
    divTaskContainerHtmlElement.appendChild(buttonFinishTaskHtmlElement);

    // Por fim, colocamos a classe .task na div para que possamos deixar ela com os estilos que quisermos
    divTaskContainerHtmlElement.classList.add("task");

    var taskList = document.getElementById("taskList");

    // Adicionamos o elemento criado ao elemento de lista de tarefas no HTML
    taskList.appendChild(divTaskContainerHtmlElement);

    // Após encerrar toda a tarefa, vamos apagar o campo onde digitamos
    var taskTextarea = document.getElementById("task");
    taskTextarea.value = "";
  };

  // Buscamos pelo botão de limpar lista na nossa DOM
  var cleanTasksButton = document.getElementById("cleanTasks");

  // Adicionamos a função de click para poder excluir todas as tasks
  cleanTasksButton.onclick = function () {
    // Procuramos o elemento com id taskList e, em seguida, apagamos todo o conteúdo interno de seu HTML
    var taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
  };
};
