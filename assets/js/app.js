const personajes = [
  {
    id: 1,
    nombre: "Frieren",
    imagen: "https://i.pinimg.com/736x/f5/70/44/f57044afc5acd506cbc80540ed1125d8.jpg",
  },
  {
    id: 2,
    nombre: "Himmel",
    imagen: "https://i.pinimg.com/736x/14/bf/2f/14bf2f7e22a098e48c12d6931ed9b9db.jpg",
  },
  {
    id: 3,
    nombre: "Heiter",
    imagen: "https://i.pinimg.com/736x/a1/db/09/a1db090b0cfedb59f7aff8dde3bdc762.jpg",
  },
  {
    id: 4,
    nombre: "Eisen ",
    imagen: "https://i.pinimg.com/736x/88/fa/47/88fa473abfdd3aa3ff90958b1530f79f.jpg",
  },
  {
    id: 5,
    nombre: "Denken",
    imagen: "https://i.pinimg.com/736x/45/ee/be/45eebe84da41d1a9207260049ee4fc43.jpg",
  },
];

const contendorPersonajes = document.querySelector("#contendorPersonajes");

const renderizarPersonajes = (arregloPersonaje) => {

  arregloPersonaje.forEach((personaje) => {
    contendorPersonajes.innerHTML += `
<div class="col-3">
  <div class="card" style="width: 18rem">
    <img
      src="${personaje.imagen}"
      class="card-img-top"
      alt="imagen de sou sou no frieren"
      style="height: 150px; object-fit: contain;"
    />

    <div class="card-body">
      <h5 class="card-title">${personaje.nombre}</h5>
      <a href="#" class="btn btn-primary">Go somewhere</a>
    </div>
  </div>
</div>
`;
  });
};

renderizarPersonajes(personajes)