# Pequeno Gigante - Página de Apresentação e Pré-Venda

Página responsiva e otimizada para mobile, criada para apresentar o filhote Boerboel "Pequeno Gigante" do canil Imperon Dogs, com foco em conversão para WhatsApp.

## 📋 Conteúdo do Projeto

```
pequeno-gigante/
├── index.html          # Ficheiro HTML principal
├── styles.css          # Estilos CSS (design responsivo)
├── script.js           # Funcionalidades JavaScript
├── logo.png            # Logótipo do canil Imperon Dogs
└── README.md           # Este ficheiro
```

## 🎨 Características de Design

### Cores Utilizadas
- **Azul-Marinho Escuro** (`#1a2e4a`) - Cor primária, transmite confiança e elegância
- **Cinza Claro/Prata** (`#c9b8a8` e `#d4d4d4`) - Cores secundárias, acentos sofisticados
- **Branco** (`#ffffff`) - Fundo limpo e moderno
- **Verde WhatsApp** (`#25d366`) - Botão de ação principal

### Estrutura da Página

1. **Header/Navegação** - Logótipo e menu de navegação sticky
2. **Hero Section** - Imagem impactante do filhote com título emocional
3. **Vídeo Section** - Espaço para vídeo curto do filhote
4. **Identificação do Filhote** - Informações sobre os pais (Ramsdele e Ziga)
5. **Temperamento** - Características comportamentais em cards
6. **Apelido "Pequeno Gigante"** - Explicação do contraste entre tamanho e comportamento
7. **Equilíbrio Companhia/Proteção** - Detalhes sobre a dualidade do cão
8. **Pais do Filhote** - Galeria com informações dos pais
9. **Para Quem é Ideal** - Perfis de famílias ideais
10. **Responsabilidade e Cuidados** - Necessidades do cão
11. **Sobre o Canil** - Informações do Imperon Dogs
12. **Call to Action** - Botão WhatsApp
13. **Footer** - Contacto e informações finais

## 🚀 Como Usar

### 1. Abrir a Página Localmente
Simplesmente abra o ficheiro `index.html` num navegador web:
```bash
# No terminal, navegue até à pasta do projeto
cd /home/ubuntu/pequeno-gigante

# Abra com um servidor local (recomendado)
python3 -m http.server 8000
# Depois acesse: http://localhost:8000
```

### 2. Personalizar o Número de WhatsApp
Edite o ficheiro `script.js` e substitua o número:

```javascript
// Linha 8 - Substitua com o número real
const WHATSAPP_NUMBER = '351XXXXXXXXX'; // Formato: país + número sem espaços
```

**Exemplo:**
```javascript
const WHATSAPP_NUMBER = '351912345678'; // Portugal
```

### 3. Personalizar a Mensagem do WhatsApp
No ficheiro `script.js`, linha 11:

```javascript
const WHATSAPP_MESSAGE = 'Olá! Gostaria de saber mais sobre o Pequeno Gigante. Pode ajudar-me?';
```

### 4. Adicionar Imagens Reais
Substitua os placeholders de imagens:

- **Imagem do Filhote**: Substitua o `hero-placeholder` no HTML por uma `<img>` real
- **Vídeo**: Substitua o `video-placeholder` por um `<iframe>` do YouTube ou Vimeo
- **Imagens dos Pais**: Substitua os `parent-image-placeholder` por imagens reais

**Exemplo para adicionar imagem do filhote:**
```html
<!-- Antes (placeholder) -->
<div class="hero-placeholder">
    <div class="placeholder-icon">🐕</div>
    <p>Imagem do Pequeno Gigante</p>
</div>

<!-- Depois (imagem real) -->
<img src="pequeno-gigante.jpg" alt="Pequeno Gigante" class="hero-image">
```

### 5. Adicionar Vídeo
```html
<!-- Substitua o video-placeholder por: -->
<iframe width="100%" height="500" src="https://www.youtube.com/embed/VIDEO_ID" 
        frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen></iframe>
```

## 📱 Responsividade

A página é totalmente responsiva e otimizada para:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (até 767px)

Breakpoints CSS:
- `@media (max-width: 768px)` - Tablet
- `@media (max-width: 480px)` - Mobile

## ✨ Funcionalidades JavaScript

### 1. Botão WhatsApp
Ao clicar, abre o WhatsApp com mensagem pré-preenchida.

### 2. Scroll Suave
Navegação com scroll suave entre seções.

### 3. Animações ao Scroll
Elementos animam quando entram no viewport (fade-in).

### 4. Highlight de Link Ativo
O link da navegação ativa é destacado conforme o scroll.

### 5. Acessibilidade
- Suporte para teclado (Ctrl + W abre WhatsApp)
- Modo escuro automático (se o sistema operativo usar)
- Redução de movimento para utilizadores que preferem

## 🎯 Otimizações para Conversão

1. **CTA Claro e Destacado** - Botão WhatsApp verde e grande
2. **Conteúdo Emocional** - Textos focados em criar conexão
3. **Design Limpo** - Sem distrações, foco no filhote
4. **Mobile-First** - Otimizado para telemóvel (onde WhatsApp é usado)
5. **Velocidade** - Sem dependências externas, carrega rápido
6. **Confiança** - Logótipo e informações sobre o canil

## 🔧 Personalização Avançada

### Mudar Cores
Edite as variáveis CSS no topo de `styles.css`:

```css
:root {
    --primary-dark: #1a2e4a;      /* Azul escuro */
    --primary-light: #c9b8a8;     /* Bege/Bronze */
    --accent-silver: #d4d4d4;     /* Cinza claro */
    --white: #ffffff;              /* Branco */
    /* ... outras cores ... */
}
```

### Adicionar Google Analytics
No final do `index.html`, antes de `</body>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Adicionar Favicon
Adicione ao `<head>` do HTML:

```html
<link rel="icon" type="image/png" href="logo.png">
```

## 📊 SEO e Meta Tags

A página inclui meta tags básicas. Para melhorar o SEO:

1. Adicione uma descrição mais detalhada em `<meta name="description">`
2. Adicione `<meta name="keywords">`
3. Adicione Open Graph tags para partilha em redes sociais

**Exemplo:**
```html
<meta property="og:title" content="Pequeno Gigante - Imperon Dogs">
<meta property="og:description" content="Um Boerboel equilibrado, dócil e protetor">
<meta property="og:image" content="logo.png">
<meta property="og:url" content="https://seu-dominio.com">
```

## 🚀 Hospedagem

### Opções Recomendadas:
1. **GitHub Pages** - Gratuito, ideal para sites estáticos
2. **Netlify** - Gratuito, deploy automático
3. **Vercel** - Gratuito, muito rápido
4. **Hosting Tradicional** - Qualquer servidor web

### Deploy no GitHub Pages:
```bash
# 1. Crie um repositório no GitHub
# 2. Faça upload dos ficheiros
# 3. Vá a Settings > Pages > Source > main branch
# 4. Pronto! Seu site estará em https://seu-usuario.github.io/seu-repo
```

## 📝 Notas Importantes

1. **Número de WhatsApp**: Certifique-se de que usa o formato correto (país + número)
2. **Imagens**: Para melhor performance, comprima as imagens antes de fazer upload
3. **Testes**: Teste a página em vários dispositivos e navegadores
4. **Atualizações**: Mantenha o conteúdo atualizado com informações do filhote

## 🎓 Estrutura do Código

### HTML
- Semântico e acessível
- Sem dependências externas
- Otimizado para SEO

### CSS
- Mobile-first
- Variáveis CSS para fácil personalização
- Suporte para modo escuro
- Animações suaves

### JavaScript
- Vanilla JS (sem frameworks)
- Leve e rápido
- Funcionalidades opcionais (não quebra sem JS)

## 📞 Suporte e Customização

Se precisar de ajustes adicionais:
1. Edite o HTML para mudar conteúdo
2. Edite o CSS para mudar estilos
3. Edite o JavaScript para adicionar funcionalidades

## ✅ Checklist Antes de Publicar

- [ ] Número de WhatsApp atualizado
- [ ] Imagens reais adicionadas
- [ ] Vídeo do filhote adicionado
- [ ] Conteúdo revisado e sem erros
- [ ] Testado em mobile
- [ ] Testado em desktop
- [ ] Botão WhatsApp funciona
- [ ] Meta tags atualizadas
- [ ] Favicon adicionado
- [ ] Hospedagem configurada

## 📄 Licença

Este projeto é fornecido como está. Sinta-se livre para usar, modificar e distribuir conforme necessário.

---

**Criado com ❤️ para o Imperon Dogs e o Pequeno Gigante**

Última atualização: Janeiro 2025
