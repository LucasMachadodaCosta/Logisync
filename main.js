let trilho = document.getElementById('trilho')
let body = document.querySelector('body')
let section = document.querySelector('section')


trilho.addEventListener('click', () => {
    trilho.classList.toggle('dark')
    body.classList.toggle('dark')
    section.classList.toggle('dark')
})