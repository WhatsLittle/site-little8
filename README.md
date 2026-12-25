# Little8

Site institucional da **Little8**, estúdio digital que cria sites
institucionais, landing pages e agentes de IA.

O site apresenta os serviços, os projetos de demonstração, como o trabalho
funciona, as dúvidas frequentes e um formulário que monta o pedido de
orçamento e abre direto no WhatsApp.

<p align="center">
  <img src="docs/capa-readme.png" alt="Little8 no computador, tema claro" width="72%" />
  &nbsp;&nbsp;&nbsp;
  <img src="docs/mobile-claro.png" alt="Little8 no celular, tema claro" width="20.8%" />
</p>

<p align="center">
  <img src="docs/capa-readme-escuro.png" alt="Little8 no computador, tema escuro" width="72%" />
  &nbsp;&nbsp;&nbsp;
  <img src="docs/mobile-escuro.png" alt="Little8 no celular, tema escuro" width="20.8%" />
</p>

## Sobre o projeto

A ideia do layout editorial veio do sangue jornalístico por trás da Little8:
edição e data no topo, títulos como manchetes, filetes entre as seções e
conteúdo em colunas. A intenção foi fugir do padrão dos sites de
desenvolvimento, com fundo escuro e detalhes em verde ou roxo, e criar uma
identidade própria.

## Tecnologias

- **HTML, CSS e JavaScript puros**, sem frameworks e sem dependências
- **CSS Grid e Flexbox** para o layout responsivo
- **Variáveis CSS** para as cores e os dois temas, claro e escuro
- **Google Fonts**: DM Serif Display, Inter e Source Serif 4
- **Ícones e selo em SVG**, desenhados no próprio código
- **Git e GitHub** para o controle de versões
- **Chrome DevTools e Lighthouse** para testar e medir

## Recursos

- Layout em estilo de jornal, com modo claro e modo escuro (segue o aparelho e
  tem botão para trocar; a escolha fica salva no navegador).
- Formulário de orçamento com validação, que abre o pedido pronto no WhatsApp.
- Botão flutuante de WhatsApp no celular, que aparece depois da primeira tela e
  some na seção de orçamento.
- Entrada suave dos blocos ao rolar a página, respeitando quem pediu para
  reduzir movimento.
- Política de privacidade (LGPD) em janela modal.

## Acessibilidade

- Link "Pular para o conteúdo" para quem navega pelo teclado.
- Foco sempre visível ao percorrer a página com a tecla Tab.
- Dúvidas frequentes em botões com `aria-expanded`, e todas as respostas
  aparecem mesmo se o JavaScript falhar.
- Links que abrem em nova aba avisam isso a quem usa leitor de tela.
- Setas e ícones decorativos escondidos dos leitores de tela.
- Formulário com rótulos ligados aos campos, mensagens de erro claras e aviso
  de retorno anunciado por leitor de tela.
- Política de privacidade em janela nativa (`<dialog>`): fecha com a tecla
  Esc, pelo botão ou clicando fora.
- Respeita quem pediu menos movimento no aparelho: animações e rolagem suave
  são desligadas.
- Modo claro e escuro, que seguem a preferência do aparelho.
- Botão flutuante do WhatsApp fora da ordem do teclado enquanto está
  escondido.

## Busca e compartilhamento

- Descrição para os buscadores e endereço canônico definido.
- Prévia com título, descrição e imagem ao compartilhar o link (Open Graph).
- Dados estruturados (JSON-LD) com empresa, serviços, contato e horário.
- Ícones para a aba do navegador e para a tela inicial do celular.
- Cor da barra do navegador ajustada ao modo claro e ao modo escuro.
- `sitemap.xml` e `robots.txt` para os buscadores encontrarem a página.

## Estrutura

```
site-little8/
├── index.html              página única do site
├── estilo.css              estilos (variáveis de cor, temas e layout)
├── principal.js            comportamento da página
├── tema-inicial.js         aplica o tema salvo antes da primeira pintura
├── README.md               este arquivo
├── favicon.svg
├── favicon.ico
├── apple-touch-icon-180.png
├── sitemap.xml             lista de páginas para os buscadores
├── robots.txt              orientações aos buscadores e endereço do sitemap
├── docs/                   prints do site usados neste README
└── imagens/                imagens do site (cards de projeto e compartilhamento)
```

## Onde alterar o que muda com frequência

- **Número do WhatsApp:** em um único lugar, no link `link-contato--whatsapp`
  do `index.html`. O formulário e o botão flutuante leem esse mesmo endereço.
- **Projetos:** cada projeto é um `<article class="cartao-projeto">` na seção de
  projetos. A imagem fica em `imagens/`, em formato WebP, de preferência com
  1200 × 750 px (proporção 16:10).
- **Cores e temas:** variáveis no começo do `estilo.css`; o modo escuro está em
  `:root[data-tema="escuro"]`.

## Projetos de demonstração

- [Métrica Vidros](https://whatslittle.github.io/metricavidros-landingpage/):
  landing page para vidraçaria
- [CarCraft](https://carcraft.little8.com.br): landing page para oficina
  mecânica
- [Askléa Odontologia](https://asklea.little8.com.br): site institucional para
  clínica odontológica

Todos usam informações fictícias, para demonstração.

## Contato

- Site: https://little8.com.br
- E-mail: little8.works@gmail.com
- Instagram: [@little8.works](https://instagram.com/little8.works)

---

Feito por **Girleide Alves** · [Little8](https://www.instagram.com/little8.works/)
