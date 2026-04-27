'use script'

async function getUrlFotos(raca){
    const url = `https://dog.ceo/api/breed/${raca}/images`
    const response = await fetch(url)
    const data = await response.json()
    return data.message
}

function criarFoto(urlFoto){
    const foto = document.createElement('img')
    foto.src = urlFoto
    foto.className = 'foto'
    return foto
}

async function preencherGaleria (){
    const galeria = document.getElementById('container-galeria')

    const raca = document.getElementById('raca').value
    const urlFotos = await getUrlFotos(raca)

    const fotos = urlFotos.map(criarFoto)

    galeria.replaceChildren(...fotos)
}    

document.getElementById('buscar').addEventListener('click', preencherGaleria)

function criarFoto(urlFoto){
    const foto = document.createElement('img')
    foto.src = urlFoto
    foto.className = 'foto'

    foto.addEventListener('click', () => {
        abrirModal(urlFoto)
    })

    return foto
}

const modal = document.getElementById('modal')
const imagemModal = document.getElementById('imagem-modal')
const fechar = document.getElementById('fechar')

function abrirModal(url){
    imagemModal.src = url
    modal.style.display = 'flex'
}

fechar.addEventListener('click', () => {
    modal.style.display = 'none'
})

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none'
    }
})