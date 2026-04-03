/*
                <li class="item"><a href="">Text</a></li>
                <li class="item"><a href="">Text</a></li>
                <li class="item"><a href="">Text</a></li>
*/
let nextPageUrl = null;
document.querySelector('#nextBtn').addEventListener('click', async () => {
    if (!nextPageUrl) return;
    const nextData = await request(nextPageUrl);
    showCharacters(nextData);
});

let previousPageUrl = null;
document.querySelector('#prevBtn').addEventListener('click', async () => {
    if (!previousPageUrl) return;
    const prevData = await request(previousPageUrl);
    showCharacters(prevData);
});

const request = async (url) => {
    const data = await fetch(url);
    console.log(data);
    if (data.status >= 200 && data.status < 300) {
        return data.json()
    } else {
        throw new Error("Сталась помилка під час виконання запиту за url: " + url)
    }
}

const user = {
    name: 'Ivan',
    surname: 'Ivanov'
}


async function req(url, option = {}) {
    const data = await fetch(url, {
        method: "POST",
        headers: {

        },
        body: JSON.stringify(user)
    });
    return data.json()
}




function clickLink(link = '') {
    if (link.includes('character')) {
        request(link)
            .then(e => showCharacters(e))
            .catch(e => console.error(e))
    } else if (link.includes('episode')) {
        request(link)
            .then(e => showEpisodes(e))
            .catch(e => console.error(e))
    } else if (link.includes('location')) {
        request(link)
            .then(e => showLocations(e))
            .catch(e => console.error(e))
    }
}

async function showCharacters(data) {
    console.log(data)
    document.querySelector('.right_column').innerHTML = '';
    document.querySelector('.left_column').innerHTML = '';
    nextPageUrl = data.info.next;
    previousPageUrl = data.info.prev;
    console.log(data);
    for (let i = 0; i < 6; i++) {
        const divR = document.querySelector('.right_column')
        const divL = document.querySelector('.left_column')
        const divToInsert = new CreateTag('div')
        divToInsert.element.classList.add("character-card");

        divToInsert.element.insertAdjacentHTML('afterbegin', `
    <img src="${data.results[i].image}">

    <div class="character-info">
        <p>${data.results[i].name}</p>
        <span>${data.results[i].status} - ${data.results[i].species}</span>

        <p>Last known location:</p>
        <span>${data.results[i].location.name}</span>

        <p>First seen in:</p>
                <span class="episode">Loading...</span>
            </div>
        `);
        const episodeSpan = divToInsert.element.querySelector('.episode');
        const episodeName = await getEpisode(data.results[i].episode[0]);
        episodeSpan.textContent = episodeName;

        if (i % 2 === 0) {
            divR.appendChild(divToInsert.element);
        } else {
            divL.appendChild(divToInsert.element);
        }
    }
    console.log(data.info.next)
}

function showLocations(data) {
    console.log(data);
}

function showEpisodes(data) {
    console.log(data);
}

async function getEpisode(url) {
    try {
        const episode = await request(url);
        return episode.name;
    } catch (err) {
        console.error(err);
        return "unknown";
    }
}



request("https://corsproxy.io/?https://rickandmortyapi.com/api")
    .then(data => {
        console.log(data);
        const newNavigation = Object.entries(data).map(el => {
            return addLinkNavigation(el[0], el[1])
        })
        document.getElementById('navigation').append(...newNavigation)
    })

class CreateTag {
    constructor(nameTag) {
        this.element = document.createElement(nameTag);
    }
}

class CreateNavigation extends CreateTag {
    constructor(nameTag = 'li', href = '', value = '') {
        super(nameTag)
        if (href !== '') {
            this.element.addEventListener('click', () => { clickLink(href) })
            this.element.dataset.link = href;
        }
        if (value !== '') {
            this.element.innerText = value;
        }
    }
}

function addLinkNavigation(key, value) {
    const li = new CreateNavigation('li');
    li.element.classList.add('item')
    const a = new CreateNavigation('a', value, key)
    li.element.append(a.element)
    return li.element
}






/*
const req  = fetch('https://rickandmortyapi.com/api');

req
.then(e => e.json())
.then(e => console.log(e))
.catch(er => console.error(er));
*/

/*
const ret = req.then((e)=>{
   //console.log(e);
    return e.json()
})

ret.then((data)=>{
    console.log(data);
    
})

*/


