# Landing Page - Bruna Nutricionista

Uma landing page premium e acolhedora para a nutricionista Bruna, especializada em nutrição clínica e comportamental.

## 🎨 Design System

### Princípios de Design

- **Estética**: Premium, acolhedora e humana
- **Paleta de cores**: Tons de oliva, neutros quentes e toques sutis de verde-sage
- **Tipografia**: Playfair Display para títulos, Inter para corpo do texto
- **Tom de voz**: Profissional mas acessível, científica sem ser fria

### Cores Utilizadas

- **Primárias**: `#4A5D4E` (olive), `#6F8A75` (olive light), `#384A3D` (olive dark)
- **Neutras**: Branco puro, creme, linho, cinza quente, carvão
- **Acentuadas**: Sage, peach, gold soft

## 📱 Estrutura da Landing Page

### Seções Implementadas

1. **Header** - Navegação fixa com logo
2. **Hero** - Apresentação principal com chamada para ação
3. **Por que Bruna** - Três cards destacando diferenciais
4. **Como Funciona** - Simulação de conversa/chat
5. **Segurança & Confiança** - Lista de garantias profissionais
6. **CTA Final** - Chamada final para agendamento
7. **Footer** - Informações de contato e registro profissional

### Funcionalidades

- **Responsividade completa** para desktop, tablet e mobile
- **Animações suaves** de entrada e hover
- **Scroll suave** para navegação interna
- **Estados de loading** nos botões CTA
- **Mensagens de feedback** simuladas

## 🚀 Como Usar

1. Abra o arquivo `index.html` em qualquer navegador moderno
2. A página é totalmente responsiva e funciona em todos os dispositivos
3. Os botões CTA simulam o processo de agendamento

## 📁 Estrutura de Arquivos

```
├── index.html          # Página principal
├── styles.css          # Estilos CSS seguindo design system
├── script.js           # Interatividade JavaScript
├── README.md           # Este arquivo
└── assets/             # Pasta para imagens e recursos
    └── images/         # Imagens do projeto
```

## 🎯 Características Técnicas

- **HTML5 semântico** com acessibilidade
- **CSS Grid e Flexbox** para layouts responsivos
- **Variáveis CSS** para manutenção fácil das cores
- **Google Fonts** (Playfair Display + Inter)
- **Intersection Observer** para animações de scroll
- **Vanilla JavaScript** sem dependências externas

## 🔧 Personalização

### Alterar Cores

As cores estão definidas como variáveis CSS no `:root`. Para alterar:

```css
:root {
  --olive: #SUA_COR_AQUI;
}
```

### Modificar Conteúdo

Edite diretamente o arquivo `index.html` para alterar textos, ou ajuste no CSS para layout.

### Adicionar Imagens

Coloque imagens na pasta `assets/images/` e referencie no HTML:

```html
<img src="assets/images/sua-imagem.jpg" alt="Descrição" />
```

## 📊 Performance

- **CSS otimizado** com variáveis e seletores eficientes
- **Imagens lazy-loaded** (preparado para implementação)
- **Animações leves** usando transform e opacity
- **Mobile-first** approach na responsividade

---

**Desenvolvido seguindo princípios de UX/UI para profissionais de saúde, focando em confiança, empatia e resultados reais.**
