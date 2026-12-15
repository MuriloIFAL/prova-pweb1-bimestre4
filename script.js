//comentarios por murilo e joaquim "o baiano" joaquim
const form = document.querySelector("#cadastro");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const cpf = document.querySelector("#CPF");
const dataNascimento = document.querySelector("#data");
const aceitou = document.querySelector("#aceita");
const aviso = document.querySelector("#aviso");

form.addEventListener("submit", (evento) => {
  evento.preventDefault(); 


  [nome, email, cpf, dataNascimento, aceitou].forEach((c) => c.classList.remove("erro"));
  aviso.className = "";

  // a primeira regra que falhar vira a mensagem e o campo ganha a classe "erro"
  if (nome.value.trim() === "") {
    return falhar(nome, "Informe o seu nome.");
  }

  if (!email.value.includes("@") || !email.value.includes(".")) {
    return falhar(email, "E-mail inválido.");
  }

  // esse ai remove qualquer caractere que não seja número e verifica se tem 11 dígitos
  const cpfLimpo = cpf.value.replace(/\D/g, "");
  if (cpfLimpo.length !== 11) {
    return falhar(cpf, "CPF inválido (deve conter 11 números).");
  }

  if (dataNascimento.value === "") {
    return falhar(dataNascimento, "Informe a sua data de nascimento.");
  }

  if (!aceitou.checked) {
    return falhar(aceitou, "Você precisa aceitar os termos.");
  }

  // Se vc passou por tudo
  aviso.textContent = `Cadastro de ${nome.value} enviado parabens!`;
  aviso.classList.add("ok");
});

function falhar(campo, mensagem) {
  campo.classList.add("erro");
  campo.focus();
  aviso.textContent = mensagem;
  aviso.classList.add("ruim");
}
