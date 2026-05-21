const searchInput =
document.querySelector('.search-box input');

const produtos =
document.querySelectorAll('.produto');

const quantidadeElements =
document.querySelectorAll('.quantidade');

const statusElements =
document.querySelectorAll('.status');

const button =
document.querySelector('.search-button');

const footer =
document.querySelector('footer p');

const observer =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add('show');

        }

    });

},{
    threshold: 0.15
});

produtos.forEach(produto => {

    observer.observe(produto);

    produto.addEventListener('mousemove', e => {

        const rect =
        produto.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        produto.style.setProperty('--x', `${x}px`);
        produto.style.setProperty('--y', `${y}px`);

    });

});

searchInput.addEventListener('input', () => {

    const value =
    searchInput.value.toLowerCase();

    produtos.forEach(produto => {

        const nome =
        produto.querySelector('h2')
        .textContent
        .toLowerCase();

        const categoria =
        produto.querySelector('.categoria')
        .textContent
        .toLowerCase();

        const match =
        nome.includes(value) ||
        categoria.includes(value);

        produto.style.display =
        match ? 'block' : 'none';

    });

});

quantidadeElements.forEach(element => {

    const texto =
    element.textContent;

    const numeroFinal =
    parseInt(texto.replace(/\D/g, ''));

    let contador = 0;

    const interval = setInterval(() => {

        contador +=
        Math.ceil(numeroFinal / 35);

        if(contador >= numeroFinal){

            contador = numeroFinal;

            clearInterval(interval);
        }

        element.textContent =
        `Quantidade: ${contador}`;

    }, 25);

});

statusElements.forEach(status => {

    const texto =
    status.textContent.trim();

    if(texto === 'Disponível'){

        status.innerHTML =
        '🟢 Disponível';

    }

    else if(texto === 'Baixo Estoque'){

        status.innerHTML =
        '🟠 Baixo Estoque';

    }

    else{

        status.innerHTML =
        '🔴 Crítico';
    }

});

button.addEventListener('click', () => {

    button.innerHTML =
    'Buscando...';

    button.style.opacity = '.8';

    setTimeout(() => {

        button.innerHTML =
        'Buscar';

        button.style.opacity = '1';

    }, 1200);

});

const anoAtual =
new Date().getFullYear();

footer.innerHTML =
`LOGISYNC© ${anoAtual}`;