const url = 'https://rickandmortyapi.com/api/character';
const container = document.querySelector(".container");
const details = document.querySelector(".details");
const search = document.getElementById('search');
const searchBtn = document.getElementById('searchBtn');
const out = document.getElementById('result')

const searchCharacter = () => {
    const name = search.value.trim();

    if (name === "") return;

    container.innerHTML = ""; 

    fetch(url + `/?name=${name}`)
        .then(response => {
            if (!response.ok) throw new Error("No encontrado");
            return response.json();
        })
        .then(data => {
            data.results.forEach(character => {
                const characterCard = card(character);
                container.appendChild(characterCard);
            });
        })
        .catch(() => {
            container.innerHTML = "<p>No se encontraron personajes</p>";
        });
};
searchBtn.addEventListener('click', searchCharacter);



const card = character => {
    const div = document.createElement('div')
    div.className = 'card'
    const html = `
    <img src="${character.image}" alt="">
    <h2>${character.name}</h2>
    <button class="btn" data-id= "${ character.id }" >Ver ID</button>
    `
    div.innerHTML = html
    return div
}

const switchDiv = () => {
    container.classList.toggle('invisible')
    details.classList.toggle('invisible')
}

const getId = (e) => {
    if(e.target.classList.contains('btn')){
    const id = e.target.getAttribute('data-id')
    fetch(url + '/' + id)
        .then(response => response.json())
        .then(character => {
        const html = `
            <h2>${character.name}</h2>
            <img src="${character.image}" alt="">
            <p>Especie: ${character.species}</p>
            <p>Estado: ${character.status}</p>
            <p>Género: ${character.gender}</p>
            <p>Origen: ${character.origin.name}</p>
            <p>Ubicación: ${character.location.name}</p>
        `
        details.querySelector('div').innerHTML = html
        switchDiv()
        })
    }
}
const page = Math.ceil(Math.random() * 42)
fetch(url + '?page=' + page)
    .then((response) => response.json())
    .then(data => {
        data.results.forEach(character => {
            const characterCard = card(character)
            container.appendChild(characterCard);

        })
    })

container.addEventListener('click', getId)