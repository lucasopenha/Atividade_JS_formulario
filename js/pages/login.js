const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");
const nome = document.getElementById("nome")
const idade = document.getElementById("idade")
const email = document.getElementById("email")
const cpf = document.getElementById("cpf")
const senha = document.getElementById("senha")
const confirmarsenha  = document.getElementById("confirmarsenha")
const botao = document.getElementById("botaoRegis")
const msgError = document.getElementById('msg-erro')



const createDisplayMsgError = (mensagem) =>{
  msgError.textContent = mensagem
}

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

nome.addEventListener ("input", (event) =>{
     const regex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/;

     console.log(regex.test(event.target.value))

     if(event.target.value.length < 3){ 
         console.log("O nome precisa ser maior que 3 caracteres!")
     }  
     
     if(!regex.test(event.target.value)){
         console.log("Nome Inválido")
    }
 })

 const checkNome = () => {
   const nomeRegex = /^[a-zA-ZÀ-ÿ\s]+$/;

   return nomeRegex.test(nome.value) && nome.value.length > 3
 }

idade.addEventListener("input", (event) => {
    let idade = event.target.value.replace(/\D/g, "");
    console.log(idade >= 18);
})

const checkIdade = () => {
  if(idade.value >= 18){
    return true
  }else{
    return false
  }
}

email.addEventListener("input",(event) => {
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    console.log(regexEmail.test(event.target.value))

    if(regexEmail.test(event.target.value)){
    }
})

const checkEmail = () => {
  const emailRegex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email.value)
}

cpf.addEventListener("input", (event) => {
      let valorcpf = event.target.value


    valorcpf = valorcpf.replace(/\D/g, "");  
    
    
    valorcpf = valorcpf.substring(0, 11);
    
    valorcpf = valorcpf.replace(/(\d{3})(\d)/, "$1.$2");
    valorcpf = valorcpf.replace(/(\d{3})(\d)/, "$1.$2");
    valorcpf = valorcpf.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

     event.target.value = valorcpf
})

const checkCpf = () => {
  if(cpf.value.length === 14){
    return true
  }else{
    return false
  }
}

senha.addEventListener("input", (event) => {
   console.log(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,}$/
     .test(event.target.value))

})

const checkSenha = () => {
  const senhaRegex =(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,}$/)
    return senhaRegex.test(senha.value)
}

confirmarsenha.addEventListener("input", (event) => {
  let confirmar = event.target.value

  if (confirmar === senha.value){
    console.log("Senha igual")
  }else{
    console.log("Senha diferentes")
  }
 })

 const checkConfirmarSenha = () => {
  if (confirmarsenha.value === senha.value){
    return true
  }else{
    return false
  }
 }


botao.addEventListener("submit", (event) => {

  event.preventDefault()

  if(!checkNome()){
    console.log("Nome inválido")
    createDisplayMsgError("Nome invalido")
    return
  }else{
    createDisplayMsgError("")
  }

  if(!checkIdade()){
    console.log("Idade inválido")
    createDisplayMsgError("Idade invalido")
    return
  }else{
    createDisplayMsgError("")
  }

  if(!checkEmail()){
    console.log("Email inválido")
    createDisplayMsgError("Email invalido")
    return
  }else{
    createDisplayMsgError("")
  }

  if(!checkCpf()){
    console.log("CPF inválido")
    createDisplayMsgError("CPF invalido")
    return
  }else{
    createDisplayMsgError("")
  }

  if(!checkSenha()){
    console.log("Senha inválida")
    createDisplayMsgError("Senha invalida")
    return
  }else{
    createDisplayMsgError("")
  }

  if(!checkConfirmarSenha()){
    console.log("Confimar Senha inválido")
    createDisplayMsgError("Confimar senha invalido")
    return
  }else{
    createDisplayMsgError("")
  }

  console.log("Formulario deu certo ")
})


