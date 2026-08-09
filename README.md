# Código na Prática Store

Loja profissional de arquivos digitais de programação e tecnologia.

## 🚀 Visão geral

Site completo de e-commerce para venda de:

- Projetos HTML, CSS e JavaScript
- Templates de sites e landing pages
- Sistemas completos
- Projetos Python e JavaScript
- Scripts, códigos e e-books
- Arquivos ZIP de projetos prontos

## 📁 Estrutura do projeto

```
codigo-na-pratica-store/
├── public/                 # Frontend (HTML, CSS, JS)
│   ├── index.html          # Página inicial
│   ├── produtos.html       # Listagem de produtos
│   ├── produto.html        # Detalhe do produto
│   ├── categorias.html
│   ├── carrinho.html
│   ├── checkout.html
│   ├── sucesso.html
│   ├── admin/
│   │   └── index.html      # Painel administrativo
│   ├── css/
│   │   └── styles.css      # Design dark + glassmorphism
│   └── js/
│       ├── products-data.js  # Catálogo de produtos (edite aqui)
│       ├── cart.js           # Carrinho + cupons
│       └── app.js            # Lógica da loja
├── data/                   # (futuro) dados persistentes
├── uploads/                # (futuro) ZIPs e imagens (NÃO público)
└── README.md
```

## 🖥️ Como visualizar

Abra os arquivos HTML diretamente no navegador ou use um servidor local:

```bash
# Opção 1: Python
cd public
python -m http.server 8080

# Opção 2: Node (npx)
npx serve public -p 8080

# Opção 3: PHP
cd public && php -S localhost:8080
```

Acesse: http://localhost:8080

**Painel admin:** http://localhost:8080/admin/  
Login demo: `admin@codigonapratica.store` / `admin123`

## ⚙️ Configurações importantes

### 1. Produtos

Edite `public/js/products-data.js`:

- Adicione/edite o array `PRODUCTS`
- Campos: name, price, promoPrice, technologies, level, badge, zipFile, etc.
- Categorias em `CATEGORIES`

### 2. Preços e cupons

- Preços no objeto de cada produto
- Cupons em `public/js/cart.js` → `AVAILABLE_COUPONS`

### 3. Contato e redes sociais

- WhatsApp e e-mail: `index.html` (seção Contato) e footer
- Redes sociais: links no footer

### 4. Pagamentos (Mercado Pago / Stripe)

O checkout está preparado, mas **não processa pagamento real**.

Fluxo recomendado em produção:

1. Backend (Node.js + Express) cria preferência/sessão de pagamento
2. Frontend redireciona o usuário para o gateway
3. Webhook confirma o pagamento
4. Sistema gera link de download temporário/assinado
5. E-mail enviado com o link

**Nunca** armazene dados de cartão no seu servidor.  
**Nunca** exponha arquivos ZIP em pasta pública.

### 5. Backend recomendado

```
Backend sugerido:
- Node.js + Express
- better-sqlite3 ou MySQL
- bcryptjs + jsonwebtoken (auth admin)
- multer (upload de ZIP/imagem → storage privado)
- Integração Mercado Pago SDK / Stripe

API organizada:
POST   /api/products
GET    /api/products
GET    /api/products/:id
PUT    /api/products/:id
DELETE /api/products/:id
POST   /api/orders
POST   /api/payments/create
POST   /api/webhooks/mercadopago
GET    /api/downloads/:token   (protegido)
POST   /api/admin/login
CRUD   /api/coupons
```

### 6. Segurança

- Senhas com hash (bcrypt)
- Rotas admin protegidas por JWT
- Validação de formulários
- Upload apenas de .zip e imagens (whitelist)
- Arquivos pagos fora da pasta pública
- Links de download com token de uso único + expiração
- Headers de segurança (helmet)

## 🎨 Design

- Fundo escuro moderno
- Accent azul/roxo (gradiente)
- Cards glassmorphism
- Animações suaves
- Totalmente responsivo (mobile-first)
- Menu mobile, botões grandes, checkout confortável

## 📱 PWA (opcional)

Para transformar em PWA, adicione:

- `manifest.json`
- Service Worker básico
- Ícones 192x192 e 512x512

## 🔍 SEO

Já incluído:

- Title e meta description
- Open Graph básico
- URLs amigáveis (query params)
- Favicon SVG
- Estrutura semântica

Para produção: adicione sitemap.xml e dados estruturados (JSON-LD Product).

## 📦 Produtos de demonstração

10 produtos fictícios já cadastrados para demonstração (loja, landing, API Node, bot Discord, dashboard, Snake, e-book Python, clone Netflix, sistema login JWT, portfólio).

## ⚠️ Importante

Este projeto entrega o **frontend completo e funcional** (carrinho, filtros, busca, cupons, páginas de produto, admin simulado) e a **arquitetura pronta** para o backend real de pagamentos e downloads protegidos.

Os pontos de integração estão claramente marcados com comentários `<!-- CONFIG: ... -->` e `// CONFIG: ...` no código.

---

**Código na Prática Store** — Projetos e ferramentas para quem quer aprender, criar e desenvolver.
