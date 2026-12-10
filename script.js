
'use strict';

const $ = id => document.getElementById(id);
const money = n => n.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});

const services = [
    {
        name: 'Site institucional',
        price: 450,
        monthly: 50,
        desc: 'Apresente sua marca, serviços e canais de contato.'
    },
    {
        name: 'Cardápio digital',
        price: 450,
        monthly: 60,
        desc: 'Organize produtos, adicionais e uma experiência de pedido.'
    },
    {
        name: 'Catálogo digital',
        price: 600,
        monthly: 80,
        desc: 'Exiba coleções com filtros, favoritos e sacola.'
    }
];

const projects = [
    {
        name: 'Imperial Barber Club',
        category: 'Sites',
        cls: 'imperial',
        slug: 'imperial-barber-club',
        url: 'https://imperial-barber-club.pages.dev/',
        tag: 'BARBEARIA / PREMIUM',
        desc: 'Site institucional com galeria, serviços e agendamento demonstrativo.'
    },
    {
        name: 'BRASA BURGER',
        category: 'Cardápios',
        cls: 'brasa',
        slug: 'brasa-burger',
        url: 'https://brasa-burger-btf.pages.dev/',
        tag: 'GASTRONOMIA / DIGITAL',
        desc: 'Cardápio interativo com personalização, sacola e cálculo de pedidos.'
    },
    {
        name: 'VERTEX STORE',
        category: 'Catálogos',
        cls: 'vertex',
        slug: 'vertex-store',
        url: 'https://vertex-store.pages.dev/',
        tag: 'STREETWEAR / E-COMMERCE',
        desc: 'Catálogo com filtros, tamanhos, favoritos, estoque e cupons simulados.'
    }
];

$('services').innerHTML = services.map((s, i) => `
    <article>
        <p class="number">0${i + 1} / SERVIÇO</p>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <small>A partir de</small>
        <div class="price">${money(s.price)}</div>
        <p>Manutenção opcional: ${money(s.monthly)}/mês</p>
        <a class="btn ghost" href="#orcamento" data-service="${i}">
            Simular projeto ↗
        </a>
    </article>
`).join('');

$('service').innerHTML = services.map((s, i) => `
    <option value="${i}">
        ${s.name} — ${money(s.price)}
    </option>
`).join('');

const categories = ['Todos', 'Sites', 'Cardápios', 'Catálogos'];

function render(filter = 'Todos') {

    $('filters').innerHTML = categories.map(c => `
        <button class="chip"
            aria-pressed="${c === filter}"
            data-filter="${c}">
            ${c}
        </button>
    `).join('');

    $('projects').innerHTML = projects
        .map((p, i) => ({ p, i }))
        .filter(({ p }) => filter === 'Todos' || p.category === filter)
        .map(({ p, i }) => `
            <article class="project reveal">
                <div class="mock ${p.cls}">
                    <strong>${p.name}</strong>
                    <small>${p.tag}</small>
                </div>

                <div class="content">
                    <p class="number">
                        PROJETO 0${i + 1} / DEMONSTRAÇÃO
                    </p>

                    <h3>${p.name}</h3>
                    <p>${p.desc}</p>

                    <div class="actions">
                        <button class="btn ghost" data-project="${i}">
                            Detalhes
                        </button>

                        <a class="btn"
                           href="${p.url}"
                           target="_blank"
                           rel="noopener noreferrer">
                            Ver site ↗
                        </a>
                    </div>
                </div>
            </article>
        `).join('');
}

render();

$('filters').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');

    if (b) {
        render(b.dataset.filter);

        [...$('filters').children]
            .find(x => x.dataset.filter === b.dataset.filter)
            ?.focus();
    }
});

$('projects').addEventListener('click', e => {

    const b = e.target.closest('[data-project]');

    if (!b) return;

    const p = projects[Number(b.dataset.project)];

    $('modalcontent').innerHTML = `
        <div class="mock ${p.cls}">
            <strong>${p.name}</strong>
            <small>${p.tag}</small>
        </div>

        <h2>${p.name}</h2>

        <p>${p.desc}</p>

        <p>
            Projeto fictício para demonstração.
            Não realiza transações reais.
        </p>

        <a class="btn"
           href="${p.url}"
           target="_blank"
           rel="noopener noreferrer">
            Abrir demonstração ↗
        </a>
    `;

    $('modal').showModal();
});

$('close').onclick = () => $('modal').close();

function estimate() {

    const s = services[Number($('service').value)];

    const extras = [
        ...document.querySelectorAll('[data-extra]:checked')
    ];

    return {
        s,
        extras,
        total: s.price + extras.reduce(
            (a, x) => a + Number(x.value), 0
        ),
        monthly: $('maintenance').checked ? s.monthly : 0
    };
}

function update() {

    const q = estimate();

    $('total').textContent = money(q.total);

    $('monthly').textContent = q.monthly
        ? `+ ${money(q.monthly)}/mês de manutenção`
        : 'Sem manutenção mensal selecionada';

    $('status').textContent = '';
}

$('quote').addEventListener('change', update);

$('services').addEventListener('click', e => {

    const a = e.target.closest('[data-service]');

    if (a) {
        $('service').value = a.dataset.service;
        update();
    }
});

update();

function message() {

    const q = estimate();

    return `Olá, RD TECH! Gostaria de solicitar um orçamento.\n\nProjeto: ${q.s.name}\nAdicionais: ${q.extras.map(x => x.dataset.extra).join(', ') || 'Nenhum'}\nEstimativa inicial: ${money(q.total)}\nManutenção: ${q.monthly ? money(q.monthly) + '/mês' : 'Não selecionada'}\nNome/empresa: ${$('name').value.trim() || 'Não informado'}\nDetalhes: ${$('details').value.trim() || 'Não informado'}\n\nEntendo que o valor depende da confirmação do escopo.`;
}

$('quote').addEventListener('submit', e => {

    e.preventDefault();

    location.href =
        'mailto:contato.rdtech1@gmail.com?subject=' +
        encodeURIComponent('Solicitação de orçamento — RD TECH') +
        '&body=' +
        encodeURIComponent(message());

    $('status').textContent =
        'Mensagem preparada. Confira seu aplicativo de e-mail e envie quando desejar.';
});

$('copy').onclick = async () => {

    try {
        await navigator.clipboard.writeText(message());

        $('status').textContent =
            'Solicitação copiada.';

    } catch {

        $('status').textContent =
            'Não foi possível copiar automaticamente. Use o botão de e-mail.';
    }
};

$('toggle').onclick = () => {

    const open = $('navlinks').classList.toggle('open');

    $('toggle').setAttribute(
        'aria-expanded',
        String(open)
    );
};

$('navlinks').addEventListener('click', e => {

    if (e.target.closest('a')) {

        $('navlinks').classList.remove('open');

        $('toggle').setAttribute(
            'aria-expanded',
            'false'
        );
    }
});

$('year').textContent = new Date().getFullYear();
// RD TECH - Atualização Cloudflare Pages
