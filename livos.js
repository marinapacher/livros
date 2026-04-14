JavaScript

const fs = require('fs')

// ---------------- LISTA DE LIVROS ----------------
const livros = [
   {
       titulo: "Manual de assassinato para boas garotas",
       autor: "Holly Jackson",
       ano: 2019,
       paginas: 448,
       preco: 69.90
   },
   {
       titulo: "Coraline",
       autor: "Neil Gaiman",
       ano: 2002,
       paginas: 224,
       preco: 56.90
   },
   {
       titulo: "Maus",
       autor: "Art Spiegelman",
       ano: 1986,
       paginas: 296,
       preco: 105.50
   }
]

// ---------------- 1) SALVAR EM JSON ----------------
function salvarJSON(lista){
   fs.writeFileSync("livros.json", JSON.stringify(lista, null, 2))
}

// ---------------- 2) LER JSON ----------------
function lerJSON(){
   const dados = fs.readFileSync("livros.json")
   return JSON.parse(dados)
}

// ---------------- 3) MOSTRAR DADOS ----------------
function mostrarLivros(lista){
   console.log("\n===== LIVROS =====")
   lista.forEach(livro => {
      console.log(
         livro.titulo + " | " +
         livro.autor + " | R$ " +
         livro.preco.toFixed(2)
      )
   })
}

// ---------------- 4) ADICIONAR LIVRO ----------------
function adicionarLivro(lista, novoLivro){
   lista.push(novoLivro)
   return lista
}

// ---------------- 5) FILTRAR POR PREÇO ----------------
function filtrarPorPreco(lista, valor){
   return lista.filter(livro => livro.preco < valor)
}

// ---------------- 6) APLICAR DESCONTO ----------------
function aplicarDesconto(lista, porcentagem){
   return lista.map(livro => {
      return {
         ...livro,
         preco: livro.preco * (1 - porcentagem)
      }
   })
}

// ---------------- TESTE ----------------

// salvar arquivo
salvarJSON(livros)

// ler arquivo
let lista = lerJSON()

// mostrar
mostrarLivros(lista)

// adicionar novo livro
lista = adicionarLivro(lista, {
   titulo: "Heartstopper",
   autor: "Alice Oseman",
   ano: 2016,
   paginas: 380,
   preco: 21.90
})

// mostrar atualizado
mostrarLivros(lista)

// filtrar
let baratos = filtrarPorPreco(lista, 100)
mostrarLivros(baratos)

// desconto 10%
let comDesconto = aplicarDesconto(lista, 0.1)
mostrarLivros(comDesconto)