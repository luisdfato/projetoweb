//METODO DE LIMPEXZA E VALIDÇÃOC

 const email="fiap@email.com";
 const emaillimpo= email.trim(); //remove espaços (inicio e fim)
 console.log(emaillimpo)

 //Validar verifica se o dominio é valido 


 if(emaillimpo.includes("@")){
    console.log("email valido")
 }else{
    console.log("email invalido")
 }

 //Metodos de transformação de texto (split, tolowCase, Join)
// DEIXA O TEXTO EM MAIUSCULO OU MINUSCULO tolowCase
 const tituloArtigo="Aprendendo javascript raiz dev";

 const texto1 =tituloArtigo.toLowerCase();
 console.log(texto1);
// TRANSFORMA UM TEXTO ARRAY OU SEJ AUMA LISTA 
 const texto2= tituloArtigo.split(" ");
 console.log(texto2);

// o join faz o inverso ele junta tudo em uma unica string 

const texto3 = texto2.join("*");
console.log(texto3);
 
// Metodos tofixed 

const precoProduto=199.99;
const desconto= 0.15; //15%
const precoFinal = precoProduto * (1 -desconto);
console.log(precoFinal);
console.log('R$ ${precoFinal.tofixed(2)}')

//DOM (DOCUMENTO OBJECT MODEL) MODELO DE DOCUMENTO
//PERMITE O JAVASCRIPT CONVERSAR COM O NAVEGADOR 
//PARA MANIPULAR O HTML E CSS

const titulo = document.getElementById("titulo");
titulo.innerText = "Dom transformando o texto";
titulo.style.color="blue"; 

const produtos =[
    {nome:"Teclado Gamer", preco:200 , emporomocao:true},
    {nome:"Mause Gamer", preco:150 , emporomocao:false},
    {nome:"Monitor", preco:1300 , emPoromocao:true},
    {nome:"Pad Mouse", preco:50 , emPoromocao:false},
]; 

console.log(produtos);
const container = document.getElementById("lista-produtos");

function produtosCard (Lista){
    const htmlprodutos= Lista.map(item => `
        <div class="card">
        <h3>${item.nome}</h3>
        <p>Preço R$ ${item.preco}</p>
        ${item.emPromocao} ? '<span>Promocao</span: ''}
        </div>

        `).join(""); //transformar o array em uma função 

        container.innerHTML=htmlprodutos
}
produtosCard(produtos);