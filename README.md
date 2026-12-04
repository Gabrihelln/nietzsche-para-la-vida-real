# Nietzsche para la Vida Real: página de venta (LATAM, US$ 12)

Site estático (HTML, CSS e JS puros), pronto para a Vercel. Não precisa de build.

## Publicar na Vercel
1. Em vercel.com, clique em **Add New → Project** e importe este repositório.
2. Framework Preset: **Other**. Deixe Build Command e Output Directory vazios.
3. Clique em **Deploy**. Cada push na branch `main` publica de novo sozinho.

## Pendências antes de anunciar
- **Checkout (em dólar):** cole a URL HTTPS em `CHECKOUT_URL`, no `site.js`. Os botões com `data-checkout` passam a usar esse link e repassam as UTMs do anúncio. Enquanto estiver vazio, eles rolam até a oferta.
- **Meta Pixel:** já instalado (ID 1111170788636830), com PageView e o evento CliqueCheckout nos botões de compra.
