//1
let notas= [2,5,8,9,6,3,4,7,7,8,4,6,5]
let sumaNotas= 0

for (let index = 0; index < notas.length; index++) {
    sumaNotas += notas[index]
    
}
let parrafo= document.querySelector('p')
parrafo.textContent = "La suma total es: "+ sumaNotas

let card = document.querySelector('.card2')
card.innerHTML = 
<div class= "card2">
<h1> {sumaNotas} </h1>
</div>




















//2
let autos = [
    {
      marca: "Toyota",
      modelo: "Corolla",
      año: 2020,
      color: "Blanco"
    },
    {
      marca: "Ford",
      modelo: "Fiesta",
      año: 2018,
      color: "Rojo"
    },
    {
      marca: "Chevrolet",
      modelo: "Cruze",
      año: 2022,
      color: "Negro"
    },
    {
      marca: "Volkswagen",
      modelo: "Golf",
      año: 2019,
      color: "Azul"
    }
  ];