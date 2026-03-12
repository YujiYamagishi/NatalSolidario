# Documentação do Projeto - Modelo Cascata

## Site Estático para Evento Acadêmico UEPA

**Universidade:** Universidade do Estado do Pará - UEPA  
**Linguagens Utilizadas:** HTML, CSS, JavaScript  
**Metodologia:** Modelo de Desenvolvimento Cascata (Waterfall)

---

## Índice

1. [Visão Geral do Modelo Cascata](#1-visão-geral-do-modelo-cascata)
2. [Fase 1: Requisitos](#2-fase-1-requisitos)
3. [Fase 2: Design e Arquitetura](#3-fase-2-design-e-arquitetura)
4. [Fase 3: Implementação](#4-fase-3-implementação)
5. [Fase 4: Testes](#5-fase-4-testes)
6. [Fase 5: Manutenção](#6-fase-5-manutenção)
7. [Estrutura de Arquivos](#7-estrutura-de-arquivos)
8. [Tecnologias Utilizadas](#8-tecnologias-utilizadas)

---

## 1. Visão Geral do Modelo Cascata

O Modelo Cascata (Waterfall Model) é uma metodologia de desenvolvimento sequencial onde cada fase deve ser concluída antes de iniciar a próxima. As fases são:

1. **Requisitos** - Coleta e análise de requisitos
2. **Design** - Arquitetura e design do sistema
3. **Implementação** - Codificação
4. **Testes** - Verificação e validação
5. **Manutenção** - Suporte e melhorias

### Características do Modelo Cascata

- **Sequencial**: Cada fase segue linearmente a anterior
- **Documentado**: Cada fase possui documentação detalhada
- **Rígido**: Mudanças são difíceis após o início de uma fase
- **Claro**: Fronteiras bem definidas entre fases

---

## 2. Fase 1: Requisitos

### 2.1 Requisitos Funcionais

#### RF01 - Página Inicial (Hero Section)
- Exibir título do evento acadêmico
- Mostrar data do evento
- Apresentar call-to-action para inscrição
- Navegação suave para seções

#### RF02 - Seção Sobre o Evento
- Descrever o evento acadêmico
- Apresentar estatísticas (dias, atividades, palestrantes, participantes)
- Informações sobre a UEPA

#### RF03 - Programação
- Exibir programação por dia (3 dias)
- Sistema de abas (tabs) para alternar entre dias
- Listar atividades com horários

#### RF04 - Palestrantes
- Grid de cards com informações dos palestrantes
- Foto/avatar, nome, titulação e área de atuação

#### RF05 - Formulário de Inscrição
- Campos: nome, e-mail, telefone, categoria, instituição, observações
- Validação de campos obrigatórios
- Exibição de valores por categoria
- Feedback de sucesso/erro

#### RF06 - Formulário de Contato
- Campos: nome, e-mail, assunto, mensagem
- Validação de campos
- Envio de mensagem

#### RF07 - Navegação Responsiva
- Menu desktop
- Menu mobile (hamburger)
- Links de navegação para todas as seções

#### RF08 - Footer
- Informações da UEPA
- Links rápidos
- Informações de contato
- Copyright

### 2.2 Requisitos Não-Funcionais

#### RNF01 - Responsividade
- Site funcional em desktop, tablet e mobile
- Breakpoints: 768px (tablet), 480px (mobile)

#### RNF02 - Performance
- Carregamento rápido
- Código otimizado
- Sem dependências externas desnecessárias

#### RNF03 - Acessibilidade
- Estrutura semântica HTML
- Navegação por teclado
- Labels apropriados
- Contraste adequado

#### RNF04 - Compatibilidade
- Compatível com navegadores modernos
- Fallbacks para funcionalidades

#### RNF05 - UX/UI
- Design moderno e profissional
- Animações suaves
- Feedback visual nas interações

### 2.3 Requisitos de Interface

- Cores da UEPA (azul, laranja)
- Tipografia clara e legível
- Layout limpo e organizado
- Espaçamento adequado

---

## 3. Fase 2: Design e Arquitetura

### 3.1 Arquitetura do Sistema

```
Sistema (Site Estático)
├── Frontend
│   ├── HTML (Estrutura)
│   ├── CSS (Estilização)
│   └── JavaScript (Interatividade)
└── Documentação
```

### 3.2 Estrutura de Páginas

```
index.html
├── Header (Navegação)
├── Hero Section
├── Seção Sobre
├── Seção Programação
├── Seção Palestrantes
├── Seção Inscrição
├── Seção Contato
└── Footer
```

### 3.3 Design de Interface

#### Paleta de Cores
- **Primária**: #003366 (Azul escuro UEPA)
- **Secundária**: #0066CC (Azul claro)
- **Acento**: #FF6600 (Laranja)
- **Background**: #F5F5F5 (Cinza claro)
- **Texto**: #333333 (Cinza escuro)

#### Tipografia
- **Fonte Principal**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Tamanhos**:
  - H1: 2.5rem (desktop) / 2rem (mobile)
  - H2: 2rem (desktop) / 1.75rem (mobile)
  - H3: 1.5rem (desktop) / 1.25rem (mobile)
  - Base: 16px

#### Componentes

1. **Botões**
   - Primário: fundo laranja, texto branco
   - Secundário: borda branca, texto branco
   - Hover: elevação e mudança de cor

2. **Cards**
   - Fundo branco
   - Sombra suave
   - Hover: elevação

3. **Formulários**
   - Campos com borda
   - Focus: borda azul com sombra
   - Validação visual

4. **Navegação**
   - Header fixo
   - Menu horizontal (desktop)
   - Menu hamburger (mobile)

### 3.4 Arquitetura CSS

```css
Estrutura CSS
├── Reset e Variáveis CSS
├── Layout Geral
├── Header e Navegação
├── Hero Section
├── Seções
│   ├── Sobre
│   ├── Programação
│   ├── Palestrantes
│   ├── Inscrição
│   └── Contato
├── Formulários
├── Footer
├── Animações
└── Responsividade
```

### 3.5 Arquitetura JavaScript

```javascript
Estrutura JavaScript
├── Inicialização
├── Menu Mobile
├── Scroll Suave
├── Tabs de Programação
├── Formulários
│   ├── Validação
│   ├── Envio
│   └── Feedback
├── Animações de Scroll
└── Utilitários
```

---

## 4. Fase 3: Implementação

### 4.1 Estrutura de Arquivos

```
Sistema_uepa/
├── index.html          # Página principal
├── css/
│   └── style.css      # Estilos do site
├── js/
│   └── script.js      # Funcionalidades JavaScript
└── docs/
    └── MODELO_CASCATA.md  # Esta documentação
```

### 4.2 Implementação HTML

#### Estrutura Base
- DOCTYPE HTML5
- Meta tags (charset, viewport, description)
- Links para CSS
- Scripts no final do body

#### Seções Principais
1. **Header**: Logo UEPA, navegação, menu mobile
2. **Hero**: Título, subtítulo, data, botões CTA
3. **Sobre**: Texto descritivo e estatísticas
4. **Programação**: Tabs para 3 dias, lista de atividades
5. **Palestrantes**: Grid de cards com informações
6. **Inscrição**: Formulário com validação
7. **Contato**: Informações e formulário
8. **Footer**: Links e informações finais

### 4.3 Implementação CSS

#### Metodologia
- Variáveis CSS para cores, espaçamentos e fontes
- Reset CSS para consistência
- Mobile-first com media queries
- Flexbox e Grid para layout
- Animações CSS para interatividade

#### Recursos Implementados
- Header fixo com scroll
- Hero section com gradiente
- Cards com hover effects
- Formulários estilizados
- Animações suaves
- Responsividade completa

### 4.4 Implementação JavaScript

#### Funcionalidades Implementadas

1. **Menu Mobile**
   - Toggle do menu hamburger
   - Animação das barras
   - Fechamento ao clicar em link

2. **Scroll Suave**
   - Navegação entre seções
   - Compensação do header fixo

3. **Tabs de Programação**
   - Alternância entre dias
   - Ativação de conteúdo correspondente

4. **Formulários**
   - Validação de campos
   - Máscara de telefone
   - Atualização de preço por categoria
   - Mensagens de feedback
   - Simulação de envio

5. **Animações de Scroll**
   - Intersection Observer API
   - Fade-in nos elementos

6. **Header Dinâmico**
   - Mudança de sombra no scroll

---

## 5. Fase 4: Testes

### 5.1 Testes Funcionais

#### TF01 - Navegação
- [x] Menu desktop funcional
- [x] Menu mobile abre/fecha
- [x] Links navegam para seções corretas
- [x] Scroll suave funciona

#### TF02 - Formulário de Inscrição
- [x] Validação de campos obrigatórios
- [x] Validação de e-mail
- [x] Máscara de telefone
- [x] Atualização de preço por categoria
- [x] Mensagem de sucesso/erro
- [x] Limpeza do formulário após envio

#### TF03 - Formulário de Contato
- [x] Validação de campos
- [x] Validação de e-mail
- [x] Mensagem de feedback
- [x] Limpeza após envio

#### TF04 - Programação
- [x] Tabs alternam corretamente
- [x] Conteúdo aparece ao clicar na tab
- [x] Tab ativa destacada

#### TF05 - Animações
- [x] Elementos aparecem no scroll
- [x] Animações suaves
- [x] Performance adequada

### 5.2 Testes de Responsividade

#### TR01 - Desktop (> 768px)
- [x] Layout em grid
- [x] Menu horizontal
- [x] Tamanhos de fonte adequados

#### TR02 - Tablet (768px)
- [x] Layout adaptado
- [x] Menu mobile aparece
- [x] Grids se ajustam

#### TR03 - Mobile (< 480px)
- [x] Layout em coluna única
- [x] Menu hamburger funcional
- [x] Formulários legíveis
- [x] Botões com tamanho adequado

### 5.3 Testes de Compatibilidade

- [x] Chrome/Edge (últimas versões)
- [x] Firefox (últimas versões)
- [x] Safari (últimas versões)
- [x] Mobile browsers

### 5.4 Testes de Acessibilidade

- [x] Estrutura semântica HTML5
- [x] Labels em todos os inputs
- [x] Navegação por teclado funcional
- [x] Contraste adequado (WCAG AA)

### 5.5 Checklist de Qualidade

- [x] Código HTML válido
- [x] Código CSS organizado
- [x] JavaScript sem erros no console
- [x] Performance adequada
- [x] Sem dependências externas desnecessárias

---

## 6. Fase 5: Manutenção

### 6.1 Documentação de Manutenção

#### Atualizações de Conteúdo

**Como atualizar informações do evento:**
1. Abrir `index.html`
2. Localizar a seção correspondente
3. Editar texto, datas ou informações

**Exemplo - Atualizar data do evento:**
```html
<!-- Linha 42 -->
<p class="hero-date">15-17 de Dezembro de 2024</p>
```

**Exemplo - Adicionar palestrante:**
```html
<!-- Dentro da seção #palestrantes, adicionar novo card -->
<div class="palestrante-card">
    <div class="palestrante-avatar">
        <span>IN</span>
    </div>
    <h3>Nome do Palestrante</h3>
    <p class="palestrante-titulo">Titulação</p>
    <p class="palestrante-area">Área de Atuação</p>
</div>
```

#### Atualizações de Estilo

**Como alterar cores:**
1. Abrir `css/style.css`
2. Localizar `:root` (variáveis CSS)
3. Modificar valores de cores

**Exemplo:**
```css
:root {
    --cor-primary: #003366;  /* Alterar aqui */
    --cor-secondary: #0066CC; /* Alterar aqui */
    --cor-accent: #FF6600;    /* Alterar aqui */
}
```

#### Adicionar Nova Funcionalidade JavaScript

1. Abrir `js/script.js`
2. Criar nova função
3. Chamar na inicialização (`DOMContentLoaded`)

### 6.2 Procedimentos de Deploy

#### Deploy Local
1. Verificar todos os arquivos no diretório
2. Abrir `index.html` no navegador
3. Testar todas as funcionalidades

#### Deploy em Servidor

**Opções:**
- GitHub Pages
- Netlify
- Vercel
- Servidor próprio

**Passos básicos:**
1. Fazer upload dos arquivos
2. Configurar servidor web
3. Testar em produção

### 6.3 Resolução de Problemas Comuns

#### Problema: Menu mobile não funciona
**Solução:** Verificar se `script.js` está carregado corretamente.

#### Problema: Formulário não valida
**Solução:** Verificar IDs dos elementos no HTML e JavaScript.

#### Problema: Estilos não aplicam
**Solução:** Verificar caminho do arquivo CSS no HTML.

#### Problema: Animações não funcionam
**Solução:** Verificar suporte do navegador ao Intersection Observer.

### 6.4 Melhorias Futuras

#### Possíveis Aprimoramentos

1. **Backend Integration**
   - Integração com API para envio de formulários
   - Sistema de gerenciamento de inscrições
   - Painel administrativo

2. **Funcionalidades Adicionais**
   - Sistema de certificados
   - Chat ao vivo
   - Galeria de fotos
   - Notificações push

3. **Melhorias de Performance**
   - Lazy loading de imagens
   - Minificação de CSS/JS
   - Cache de recursos

4. **Acessibilidade**
   - Suporte a screen readers
   - Modo alto contraste
   - Tamanho de fonte ajustável

---

## 7. Estrutura de Arquivos

```
Sistema_uepa/
│
├── index.html                    # Página principal HTML
│   ├── Header e Navegação
│   ├── Hero Section
│   ├── Seção Sobre
│   ├── Seção Programação
│   ├── Seção Palestrantes
│   ├── Seção Inscrição
│   ├── Seção Contato
│   └── Footer
│
├── css/
│   └── style.css                # Estilos CSS
│       ├── Reset e Variáveis
│       ├── Layout Geral
│       ├── Componentes
│       ├── Animações
│       └── Responsividade
│
├── js/
│   └── script.js                # JavaScript
│       ├── Menu Mobile
│       ├── Scroll Suave
│       ├── Tabs
│       ├── Formulários
│       └── Animações
│
└── docs/
    └── MODELO_CASCATA.md        # Documentação do modelo
```

---

## 8. Tecnologias Utilizadas

### 8.1 HTML5
- Semântica moderna
- Acessibilidade
- Meta tags para SEO

### 8.2 CSS3
- Variáveis CSS (Custom Properties)
- Flexbox
- Grid Layout
- Media Queries
- Animações e Transições
- Gradientes

### 8.3 JavaScript (ES6+)
- Vanilla JavaScript (sem frameworks)
- DOM Manipulation
- Event Listeners
- Intersection Observer API
- Regular Expressions

### 8.4 Ferramentas de Desenvolvimento
- Editor de código
- Navegadores para testes
- DevTools para debug

---

## Conclusão

Este projeto foi desenvolvido seguindo rigorosamente o **Modelo Cascata**, com cada fase sendo completamente documentada e concluída antes de avançar para a próxima. O site estático resultante é:

- ✅ Totalmente funcional
- ✅ Responsivo
- ✅ Acessível
- ✅ Bem documentado
- ✅ Fácil de manter

O site está pronto para divulgar o evento acadêmico da Universidade do Estado do Pará (UEPA), fornecendo todas as informações necessárias e permitindo que os interessados se inscrevam e entrem em contato.

---

**Desenvolvido seguindo o Modelo Cascata**  
**Universidade do Estado do Pará - UEPA**  
**2024**

