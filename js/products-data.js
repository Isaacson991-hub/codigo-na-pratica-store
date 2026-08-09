/**
 * Código na Prática Store - Products Data
 * 
 * CONFIGURAÇÃO DE PRODUTOS:
 * - Adicione novos produtos neste array.
 * - image: use caminho relativo ou URL (ou deixe null para placeholder com emoji)
 * - zipFile: caminho do arquivo ZIP (protegido no backend real)
 * - price / promoPrice: em reais (número)
 * - badge: "mais-vendido" | "novo" | "oferta" | null
 * - level: "Iniciante" | "Intermediário" | "Avançado"
 * - category: deve corresponder a uma das categorias listadas
 */

const CATEGORIES = [
  { id: "desenvolvimento-web", name: "Desenvolvimento Web", icon: "💻" },
  { id: "python", name: "Python", icon: "🐍" },
  { id: "javascript", name: "JavaScript", icon: "⚡" },
  { id: "html-css", name: "HTML & CSS", icon: "🎨" },
  { id: "jogos", name: "Desenvolvimento de Jogos", icon: "🎮" },
  { id: "aplicativos", name: "Aplicativos", icon: "📱" },
  { id: "sistemas", name: "Sistemas", icon: "🛠️" },
  { id: "materiais", name: "Materiais de Estudo", icon: "📚" }
];

const PRODUCTS = [
  {
    id: 1,
    slug: "sistema-loja-completo",
    name: "Sistema de Loja Completo",
    shortDesc: "Projeto responsivo com carrinho, produtos e sistema de pedidos.",
    description: "Sistema completo de e-commerce frontend desenvolvido em HTML, CSS e JavaScript puro. Inclui listagem de produtos, filtros, carrinho de compras com localStorage, página de checkout e painel de pedidos simulado. Ideal para estudar a estrutura de uma loja moderna e personalizar para seus projetos.",
    category: "sistemas",
    technologies: ["HTML", "CSS", "JavaScript"],
    level: "Intermediário",
    price: 49.90,
    promoPrice: 19.90,
    badge: "mais-vendido",
    featured: true,
    bestseller: true,
    isNew: false,
    image: null,
    emoji: "🛒",
    gallery: ["🛒", "📦", "💳", "📱"],
    resources: [
      "Arquivos completos do projeto (HTML, CSS, JS)",
      "Código organizado e comentado",
      "Design responsivo (mobile-first)",
      "Documentação de uso e personalização",
      "Instruções de instalação",
      "Estrutura pronta para integrar backend"
    ],
    fileStructure: `loja/
├── index.html
├── produtos.html
├── carrinho.html
├── checkout.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── cart.js
│   └── products.js
└── README.md`,
    requirements: "Navegador moderno. Não requer servidor para rodar (pode abrir o index.html diretamente).",
    license: "Licença comercial e pessoal. Você pode usar em projetos próprios e de clientes. Não é permitido revender o código fonte como está.",
    zipFile: "files/sistema-loja-completo.zip" // CONFIG: caminho real do ZIP
  },
  {
    id: 2,
    slug: "landing-page-saas",
    name: "Template Landing Page SaaS",
    shortDesc: "Landing page moderna para produtos SaaS com animações e seções prontas.",
    description: "Template profissional de landing page voltada para produtos SaaS e startups. Inclui hero com CTA, features, pricing tables, testimonials, FAQ e footer. Totalmente responsiva, com animações suaves em CSS e JavaScript leve.",
    category: "html-css",
    technologies: ["HTML", "CSS", "JavaScript"],
    level: "Iniciante",
    price: 29.90,
    promoPrice: 14.90,
    badge: "oferta",
    featured: true,
    bestseller: true,
    isNew: false,
    image: null,
    emoji: "🚀",
    gallery: ["🚀", "✨", "📊", "💬"],
    resources: [
      "Arquivos HTML, CSS e JS",
      "Design moderno dark/light ready",
      "Seções: Hero, Features, Pricing, FAQ, CTA",
      "Animações CSS",
      "Documentação de personalização de cores"
    ],
    fileStructure: `landing-saas/
├── index.html
├── css/main.css
├── js/main.js
├── assets/
└── README.md`,
    requirements: "Navegador moderno.",
    license: "Uso pessoal e comercial permitido.",
    zipFile: "files/landing-page-saas.zip"
  },
  {
    id: 3,
    slug: "api-rest-nodejs",
    name: "API REST Completa com Node.js",
    shortDesc: "API REST com autenticação JWT, CRUD e documentação.",
    description: "Backend completo em Node.js + Express com autenticação JWT, rotas CRUD, validação, middleware de segurança e estrutura escalável. Inclui exemplos de integração com banco SQLite/MySQL e documentação das rotas.",
    category: "javascript",
    technologies: ["Node.js", "Express", "JWT", "SQLite"],
    level: "Intermediário",
    price: 59.90,
    promoPrice: null,
    badge: "novo",
    featured: true,
    bestseller: false,
    isNew: true,
    image: null,
    emoji: "⚙️",
    gallery: ["⚙️", "🔐", "📡", "🗄️"],
    resources: [
      "Código fonte completo da API",
      "Autenticação JWT",
      "CRUD de recursos",
      "Validação de dados",
      "Documentação das rotas (Markdown)",
      "Arquivo .env de exemplo"
    ],
    fileStructure: `api-rest/
├── src/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── app.js
├── package.json
└── README.md`,
    requirements: "Node.js 18+, npm.",
    license: "Uso pessoal e comercial.",
    zipFile: "files/api-rest-nodejs.zip"
  },
  {
    id: 4,
    slug: "bot-discord-python",
    name: "Bot Discord em Python",
    shortDesc: "Bot completo com comandos, moderação e sistema de níveis.",
    description: "Bot de Discord desenvolvido em Python com discord.py. Inclui comandos de moderação, sistema de XP/níveis, logs, e estrutura modular fácil de expandir. Ideal para servidores de estudo e comunidades.",
    category: "python",
    technologies: ["Python", "discord.py"],
    level: "Intermediário",
    price: 39.90,
    promoPrice: 24.90,
    badge: "oferta",
    featured: false,
    bestseller: true,
    isNew: false,
    image: null,
    emoji: "🤖",
    gallery: ["🤖", "💬", "📊", "🛡️"],
    resources: [
      "Código Python completo",
      "Comandos de moderação",
      "Sistema de níveis",
      "Instruções de configuração do token",
      "README detalhado"
    ],
    fileStructure: `bot-discord/
├── bot.py
├── cogs/
├── requirements.txt
└── README.md`,
    requirements: "Python 3.10+, token de bot Discord.",
    license: "Uso pessoal e em servidores próprios/comerciais.",
    zipFile: "files/bot-discord-python.zip"
  },
  {
    id: 5,
    slug: "dashboard-admin-react",
    name: "Dashboard Admin HTML/CSS/JS",
    shortDesc: "Painel administrativo moderno com gráficos e tabelas.",
    description: "Dashboard administrativo responsivo construído com HTML, CSS e JavaScript. Inclui sidebar, cards de métricas, tabelas de dados, gráficos com Chart.js e tema dark. Perfeito para integrar com qualquer backend.",
    category: "desenvolvimento-web",
    technologies: ["HTML", "CSS", "JavaScript", "Chart.js"],
    level: "Intermediário",
    price: 44.90,
    promoPrice: null,
    badge: null,
    featured: true,
    bestseller: false,
    isNew: false,
    image: null,
    emoji: "📊",
    gallery: ["📊", "📈", "🗂️", "⚙️"],
    resources: [
      "Layout completo do dashboard",
      "Componentes reutilizáveis",
      "Integração Chart.js",
      "Tema dark",
      "Documentação"
    ],
    fileStructure: `dashboard/
├── index.html
├── css/
├── js/
└── README.md`,
    requirements: "Navegador moderno. Chart.js via CDN.",
    license: "Uso pessoal e comercial.",
    zipFile: "files/dashboard-admin.zip"
  },
  {
    id: 6,
    slug: "jogo-snake-js",
    name: "Jogo Snake Clássico em JS",
    shortDesc: "Recriação do clássico Snake com pontuação e highscore.",
    description: "Implementação completa do jogo Snake usando HTML Canvas e JavaScript puro. Inclui sistema de pontuação, highscore salvo em localStorage, controles por teclado e touch, e design moderno.",
    category: "jogos",
    technologies: ["HTML", "CSS", "JavaScript", "Canvas"],
    level: "Iniciante",
    price: 19.90,
    promoPrice: 9.90,
    badge: "oferta",
    featured: false,
    bestseller: false,
    isNew: true,
    image: null,
    emoji: "🐍",
    gallery: ["🐍", "🎮", "🏆"],
    resources: [
      "Código completo do jogo",
      "Controles teclado e touch",
      "Sistema de highscore",
      "Comentários explicativos"
    ],
    fileStructure: `snake/
├── index.html
├── style.css
├── game.js
└── README.md`,
    requirements: "Navegador com suporte a Canvas.",
    license: "Uso pessoal e comercial.",
    zipFile: "files/jogo-snake-js.zip"
  },
  {
    id: 7,
    slug: "ebook-python-iniciante",
    name: "E-book: Python do Zero",
    shortDesc: "Material completo de estudo de Python para iniciantes.",
    description: "E-book em PDF + arquivos de exercícios práticos para aprender Python do zero. Cobre desde instalação até estruturas de dados, funções, arquivos e introdução a POO. Inclui desafios e soluções.",
    category: "materiais",
    technologies: ["Python", "PDF"],
    level: "Iniciante",
    price: 27.90,
    promoPrice: null,
    badge: "novo",
    featured: false,
    bestseller: false,
    isNew: true,
    image: null,
    emoji: "📘",
    gallery: ["📘", "🐍", "✏️"],
    resources: [
      "E-book em PDF (120+ páginas)",
      "Arquivos de exercícios .py",
      "Soluções comentadas",
      "Lista de projetos sugeridos"
    ],
    fileStructure: `ebook-python/
├── Python_do_Zero.pdf
├── exercicios/
└── solucoes/`,
    requirements: "Leitor de PDF. Python 3 para os exercícios.",
    license: "Uso pessoal. Não redistribuir o PDF.",
    zipFile: "files/ebook-python-iniciante.zip"
  },
  {
    id: 8,
    slug: "clone-netflix-html",
    name: "Clone Netflix (Frontend)",
    shortDesc: "Interface inspirada na Netflix com carrosséis e modal de trailer.",
    description: "Clone visual da interface da Netflix desenvolvido em HTML, CSS e JavaScript. Inclui header fixo, carrosséis de filmes, modal de detalhes e design responsivo. Ótimo para praticar layouts complexos e carrosséis.",
    category: "html-css",
    technologies: ["HTML", "CSS", "JavaScript"],
    level: "Intermediário",
    price: 34.90,
    promoPrice: 19.90,
    badge: "mais-vendido",
    featured: true,
    bestseller: true,
    isNew: false,
    image: null,
    emoji: "🎬",
    gallery: ["🎬", "📺", "🔴"],
    resources: [
      "Layout completo inspirado na Netflix",
      "Carrosséis funcionais",
      "Modal de detalhes",
      "Design responsivo",
      "Código comentado"
    ],
    fileStructure: `netflix-clone/
├── index.html
├── css/
├── js/
└── README.md`,
    requirements: "Navegador moderno.",
    license: "Uso educacional e pessoal. Não usar como serviço comercial real.",
    zipFile: "files/clone-netflix-html.zip"
  },
  {
    id: 9,
    slug: "sistema-login-jwt",
    name: "Sistema de Login + JWT",
    shortDesc: "Frontend + Backend de autenticação com JWT e proteção de rotas.",
    description: "Sistema completo de autenticação: tela de login/registro, backend Node.js com JWT, hash de senhas, proteção de rotas e área logada. Perfeito para entender o fluxo de autenticação moderno.",
    category: "sistemas",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "JWT"],
    level: "Avançado",
    price: 54.90,
    promoPrice: null,
    badge: null,
    featured: false,
    bestseller: false,
    isNew: false,
    image: null,
    emoji: "🔐",
    gallery: ["🔐", "👤", "🛡️"],
    resources: [
      "Frontend de login/registro",
      "API de autenticação",
      "JWT e bcrypt",
      "Proteção de rotas",
      "Documentação completa"
    ],
    fileStructure: `auth-system/
├── frontend/
├── backend/
└── README.md`,
    requirements: "Node.js 18+.",
    license: "Uso pessoal e comercial.",
    zipFile: "files/sistema-login-jwt.zip"
  },
  {
    id: 10,
    slug: "portfolio-developer",
    name: "Template Portfólio Developer",
    shortDesc: "Portfólio moderno e animado para desenvolvedores.",
    description: "Template de portfólio pessoal com seções Sobre, Projetos, Skills, Contato e modo escuro/claro. Animações suaves, formulário de contato e design clean focado em destaque de projetos.",
    category: "desenvolvimento-web",
    technologies: ["HTML", "CSS", "JavaScript"],
    level: "Iniciante",
    price: 24.90,
    promoPrice: 12.90,
    badge: "oferta",
    featured: false,
    bestseller: false,
    isNew: true,
    image: null,
    emoji: "💼",
    gallery: ["💼", "🖥️", "✨"],
    resources: [
      "Template completo de portfólio",
      "Modo dark/light",
      "Seções prontas",
      "Fácil personalização"
    ],
    fileStructure: `portfolio/
├── index.html
├── css/
├── js/
└── README.md`,
    requirements: "Navegador moderno.",
    license: "Uso pessoal e comercial.",
    zipFile: "files/portfolio-developer.zip"
  }
];

// Helper functions
function getProductById(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

function getProductBySlug(slug) {
  return PRODUCTS.find(p => p.slug === slug);
}

function getProductsByCategory(categoryId) {
  return PRODUCTS.filter(p => p.category === categoryId);
}

function getFeaturedProducts() {
  return PRODUCTS.filter(p => p.featured);
}

function getBestsellerProducts() {
  return PRODUCTS.filter(p => p.bestseller);
}

function getNewProducts() {
  return PRODUCTS.filter(p => p.isNew);
}

function searchProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) return PRODUCTS;
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.shortDesc.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.technologies.some(t => t.toLowerCase().includes(q)) ||
    p.category.toLowerCase().includes(q) ||
    (CATEGORIES.find(c => c.id === p.category)?.name.toLowerCase().includes(q))
  );
}

function formatPrice(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function getCategoryName(id) {
  return CATEGORIES.find(c => c.id === id)?.name || id;
}
