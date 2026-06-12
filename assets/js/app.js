const personajes = [
{ id: 1, 
nombre: "A-Bomb",
 imagen:"https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/1-a-bomb.jpg" },
{ id: 2, 
nombre: "Abe Sapien",
imagen:"https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/2-abe-sapien.jpg"},
{ id: 3, 
nombre: "Abin Sur",
imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/3-abin-sur.jpg"},
{ id: 4, 
nombre: "Abomination",
imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/4-abomination.jpg"},
{ id: 5, 
nombre: "Abraxas", 
imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/5-abraxas.jpg"},
]

let nuevoArrayPersonajes = [...personajes]


const contendorPersonajes = document.querySelector("#contendorPersonajes");

const renderizarPersonajes = (arregloPersonaje) => {

  arregloPersonaje.forEach((personaje) => {
    
    contendorPersonajes.innerHTML += `
<div class="col-md-4" data-id=${personaje.id}>
  <div class="card align-items-center " style="width: 18rem">
    <img
      src="${personaje.imagen}"
      class="card-img-top"
      alt="..."
      style="height: 300px; object-fit: contain;"
    />

    <div class="card-body">
      <h5 class="card-title">${personaje.nombre}</h5>
      <a href="#" class=" btn-eliminar btn btn-danger">Eliminar</a>
    </div>
  </div>
</div>
`;
  });
};

renderizarPersonajes(personajes)

console.log(personajes);


const formHeroe = document.querySelector("#formSuperheroe")

const nuevoNombre = document.querySelector("#nuevoNombre")
const nuevaImagen = document.querySelector("#nuevaImagen")

formHeroe.addEventListener("submit", (e) => {

  e.preventDefault()

  const nuevoPersonaje = {
    id: personajes.length +1,
    nombre: nuevoNombre.value,
    imagen: nuevaImagen.value,
  }

  console.log(nuevoPersonaje);


  contendorPersonajes.innerHTML = " ";

  nuevoArrayPersonajes.push(nuevoPersonaje)



    renderizarPersonajes(nuevoArrayPersonajes)
})



contendorPersonajes.addEventListener("click", (e) => {

  if (e.target.classList.contains("btn-eliminar")){

    const contenedorMasCercano = e.target.closest(".col-md-4")
    const idDelPersonaje = Number(contenedorMasCercano.dataset.id)

    nuevoArrayPersonajes = nuevoArrayPersonajes.filter(personaje => {

      return personaje.id !== idDelPersonaje
    })
      contendorPersonajes.innerHTML = "";

      renderizarPersonajes(nuevoArrayPersonajes)

  }
});


