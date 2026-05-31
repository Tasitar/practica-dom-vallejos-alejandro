const personajes = [
  {
    id: 1,
    nombre: "Frieren",
    imagen: "acaba la url",
  },
  {
    id: 2,
    nombre: "Himmel",
    imagen: "acaba la url",
  },
  {
    id: 3,
    nombre: "Fern",
    imagen: "acaba la url",
  },
  {
    id: 4,
    nombre: "Série ",
    imagen: "acaba la url",
  },
  {
    id: 5,
    nombre: "Frieren",
    imagen: "acaba la url",
  },
];

const contendorPersonajes = document.querySelector("#contendorPersonajes");

const renderizarPersonajes = (arregloPersonajes) => {


  arregloPersonajes.forEach((personajes) => {
    contendorPersonajes.innerHTML += `

<div class="card" style="width: 18rem;">
  <img src="..." 
  class="card-img-top" 
  alt="...">

  <div class="card-body">
    <h5 class="card-title">${personajes.nombre}</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>

        `;
  });
};

renderizarPersonajes(personajes)