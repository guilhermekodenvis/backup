window.onload = function () {
  var btLogin = document.getElementById("btLogin");

  btLogin.onclick = function (event) {
    // Previna o evento de click, se não a página vai recarregar
    event.preventDefault();

    // Encontre os elementos de input na página pelo ID
    var inputEmail = document.getElementById("email");
    var inputPassword = document.getElementById("password");

    // Pegue o valor que foi inserido neles pelo usuário
    var email = inputEmail.value;
    var password = inputPassword.value;

    // Faça as validações necessárias
    if (email === "teste@email.com" && password === "teste123") {
      alert("Seja bem-vindo(a)");
    } else {
      alert("Tente novamente");
    }
  };
};
