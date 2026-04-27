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

 