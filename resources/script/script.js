async function loadData (){
    const RESPONSE = await fetch(`https://api.tvmaze.com/shows`);
    return await RESPONSE.json();

}

let dados = await loadData ()
console.log(dados)

let body = document.querySelector("body")

dados.forEach(serie => {
    body.innerHTML +=

    `
    <h1>${serie.name}</h1>
    <p>${serie.type}</p>
    <p>${serie.genres}</p>
    <p>${serie.status}</p>
    <p>${serie.rating.average}</p>
    <img src="${serie.image.medium}">
    <P>${serie.summary}</p>
    
    `
})