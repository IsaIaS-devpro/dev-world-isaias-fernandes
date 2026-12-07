# DevWorld

<p align="center">
  <strong>An interactive software portfolio inspired by a small Texas town.</strong><br>
  Explore a 3D city, drive between destinations, and learn about Isaías Fernandes Cedro's projects and professional experience.
</p>

<p align="center">
  <a href="#english">English</a> ·
  <a href="#português-brasil">Português (Brasil)</a>
</p>

---

## English

### Overview

**DevWorld** turns a traditional portfolio into a visual, explorable city. Visitors can browse a 2D project directory or enter an interactive 3D experience, choose a vehicle, drive through the town, and open the building for each project.

The portfolio is available in **English, Portuguese and Spanish**, with language preferences saved locally in the browser.

### Highlights

- Interactive Three.js city rendered without a framework or build step
- Three drivable vehicles with individual speed and handling
- Keyboard and mobile touch controls
- Collision detection and off-road movement behavior
- Built-in town map and proximity-based destination prompts
- 2D project directory as an accessible fallback
- Dedicated professional profile page
- English, Portuguese and Spanish interface
- Responsive layouts for desktop and mobile
- Static deployment support for GitHub Pages

### Pages

| Page | Description |
| --- | --- |
| `index.html` | 3D city, garage, vehicle controls, map and welcome experience |
| `projects.html` | Project directory and individual project briefs |
| `about.html` | Professional profile, Usiminas experience and contact information |

### Project Destinations

The city currently contains four planned software projects:

- **Industrial Monitor** — Real-time monitoring of simulated factory equipment
- **Commerce & Orders** — Order and inventory consistency
- **AI Document Assistant** — Document retrieval and source-backed answers
- **Data Performance Lab** — SQL performance and execution-plan comparison

Project information is centralized in `destinations.js` and detailed briefs live in `project-briefs.js`.

### Technology

- HTML5 and modern CSS
- Vanilla JavaScript ES Modules
- [Three.js r170](https://threejs.org/) — bundled locally
- Node.js standard library HTTP server for local development
- No framework, package manager or production build required

The Three.js license is included in `THREE-LICENSE.txt`.

### Running Locally

Node.js is recommended for the local development server.

```bash
cd dev-world
node server.js
```

Open:

```text
http://127.0.0.1:4173/
```

The server is intentionally minimal and serves the project directory directly. For a 2D-only route, open:

```text
http://127.0.0.1:4173/projects.html
```

The site can also be opened through a static server or deployed as a root-level GitHub Pages site.

### Controls

#### Desktop

| Action | Keys |
| --- | --- |
| Drive forward | `W` or `Arrow Up` |
| Reverse or brake | `S` or `Arrow Down` |
| Steer left | `A` or `Arrow Left` |
| Steer right | `D` or `Arrow Right` |
| Reset vehicle | `R` |

#### Mobile

Use the on-screen directional buttons to drive, reverse and steer.

Inside the garage, you can:

- Switch between Pickup, Classic and Sport vehicles
- Enable or disable high-detail rendering
- Enable or disable engine audio
- Reset the vehicle position

### Language and Sharing

Language preference is stored in `localStorage` and can be changed through the site selector.

Example shareable URLs:

```text
projects.html?project=industrial-monitor&lang=en
projects.html?project=industrial-monitor&lang=pt
projects.html?project=industrial-monitor&lang=es
```

To visit a building directly:

```text
/?visit=industrial-monitor&lang=en
/?visit=isaias-studio&lang=pt
```

All asset paths are relative, so the portfolio can be hosted under a repository subpath.

### Publishing to GitHub Pages

1. Commit the project files to the repository.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**.
4. Select the publishing branch and `/(root)`.
5. Save and wait for GitHub Pages to publish the site.

The `.nojekyll` file disables Jekyll processing and is useful for preserving static assets and module paths.

### Project Structure

```text
.
├── index.html              # Interactive 3D landing page
├── projects.html           # Project directory shell
├── about.html              # Professional profile
├── main.js                 # Three.js scene, UI and application state
├── destinations.js         # Projects, destinations and locale helpers
├── project-briefs.js       # Trilingual project descriptions
├── portfolio.js            # 2D project directory
├── about.js                # Profile and experience content
├── city-guide.js           # Town map and proximity prompts
├── driving.js              # Vehicle physics and controls
├── streetscape.js          # Buildings, street details and signage
├── three.module.min.js     # Bundled Three.js module
├── server.js               # Local HTTP development server
├── style.css               # 3D city interface
├── portfolio.css           # 2D directory styles
└── about.css               # Profile page styles
```

### Adding a Project

1. Add a stable project ID and destination to `destinations.js`.
2. Add translated summaries and planned architecture details.
3. Add a detailed brief to `project-briefs.js`.
4. Choose an existing building index or add an appropriate 3D destination.
5. Set `x` and `z` coordinates near the building entrance.
6. When the application is published, add `demoURL`; when the repository is public, add `source`.

Keep project IDs unchanged after publishing links to avoid breaking shareable URLs.

### Author

**Isaías Fernandes Cedro**  
Full Stack Developer at Usiminas

- Email: [i-isaias@hotmail.com](mailto:i-isaias@hotmail.com)
- LinkedIn: [Isaías Fernandes Cedro](https://www.linkedin.com/in/isaias-fernandes-ab81871a4)

---

## Português (Brasil)

### Visão geral

O **DevWorld** transforma um portfólio tradicional em uma cidade pequena e interativa, inspirada no Texas. Os visitantes podem navegar pelo diretório 2D de projetos ou entrar em uma experiência 3D, escolher um veículo, dirigir pela cidade e acessar os projetos a partir de seus prédios.

A interface está disponível em **português, inglês e espanhol**, e a preferência de idioma é salva no navegador.

### Destaques

- Cidade interativa criada com Three.js
- Experiência com ou sem 3D
- Três veículos com aceleração e velocidade diferentes
- Controles por teclado e toque
- Colisão com prédios e limites da cidade
- Mapa da cidade e avisos conforme o veículo se aproxima de um destino
- Página profissional dedicada
- Interface em três idiomas
- Layout responsivo para computador e celular
- Pronto para publicação no GitHub Pages

### Páginas

| Página | Finalidade |
| --- | --- |
| `index.html` | Cidade 3D, garagem, veículos, mapa e apresentação inicial |
| `projects.html` | Diretório de projetos e páginas individuais |
| `about.html` | Perfil profissional, experiência e contatos |

### Projetos em destaque

- **Industrial Monitor** — Monitoramento em tempo real de equipamentos industriais simulados
- **Commerce & Orders** — Consistência entre pedidos e estoque
- **AI Document Assistant** — Recuperação de conteúdo e respostas com referências
- **Data Performance Lab** — Comparação de SQL, índices e planos de execução

Os dados dos projetos ficam centralizados em `destinations.js`, enquanto os textos detalhados estão em `project-briefs.js`.

### Tecnologias

- HTML5 e CSS moderno
- JavaScript com ES Modules
- Three.js r170, incluído diretamente no projeto
- Servidor HTTP local criado com o módulo padrão do Node.js
- Nenhum framework, gerenciador de pacotes ou etapa de build em produção

### Executar localmente

Com Node.js instalado, execute:

```bash
cd dev-world
node server.js
```

Acesse:

```text
http://127.0.0.1:4173/
```

Para abrir diretamente o diretório em 2D:

```text
http://127.0.0.1:4173/projects.html
```

Também é possível publicar os arquivos em um servidor estático, como o GitHub Pages.

### Controles

#### Computador

| Ação | Teclas |
| --- | --- |
| Acelerar | `W` ou `Seta para cima` |
| Frear ou dar ré | `S` ou `Seta para baixo` |
| Virar à esquerda | `A` ou `Seta para esquerda` |
| Virar à direita | `D` ou `Seta para direita` |
| Reposicionar o carro | `R` |

#### Celular

Use os botões direcionais exibidos na tela.

Na garagem é possível trocar de veículo, ativar mais detalhes visuais, habilitar o som do motor e reposicionar o carro.

### Idioma e links compartilháveis

O idioma é salvo no `localStorage` e pode ser alterado pelo seletor da página.

Exemplos:

```text
projects.html?project=industrial-monitor&lang=pt
projects.html?project=industrial-monitor&lang=en
projects.html?project=industrial-monitor&lang=es
```

Para visitar diretamente uma construção:

```text
/?visit=industrial-monitor&lang=pt
/?visit=isaias-studio&lang=pt
```

Os caminhos dos arquivos são relativos, permitindo hospedagem em uma subpasta de um repositório.

### Publicar no GitHub Pages

1. Faça o commit dos arquivos na raiz do repositório.
2. Abra **Settings → Pages**.
3. Selecione **Deploy from a branch**.
4. Escolha a branch de publicação e `/(root)`.
5. Salve e aguarde a publicação.

O arquivo `.nojekyll` evita o processamento pelo Jekyll e ajuda a preservar caminhos estáticos e módulos JavaScript.

### Estrutura do projeto

```text
.
├── index.html              # Página principal em 3D
├── projects.html           # Estrutura do diretório de projetos
├── about.html              # Perfil profissional
├── main.js                 # Cena, interface e estado da aplicação
├── destinations.js         # Projetos, destinos e idiomas
├── project-briefs.js       # Conteúdo detalhado dos projetos
├── portfolio.js            # Diretório de projetos em 2D
├── about.js                # Conteúdo do perfil e da experiência
├── city-guide.js           # Mapa e avisos de proximidade
├── driving.js              # Física e controles dos veículos
├── streetscape.js          # Prédios e elementos da cidade
├── three.module.min.js     # Biblioteca Three.js local
├── server.js               # Servidor HTTP local
├── style.css               # Interface da cidade 3D
├── portfolio.css           # Estilos do diretório 2D
└── about.css               # Estilos da página de perfil
```

### Como adicionar um projeto

1. Crie um identificador estável em `destinations.js`.
2. Informe nome, localização, resumo e tecnologias em três idiomas.
3. Adicione o texto detalhado em `project-briefs.js`.
4. Escolha um prédio existente ou configure um novo destino na cidade.
5. Defina as coordenadas `x` e `z` próximas à entrada.
6. Após publicar a aplicação, informe `demoURL`; quando o repositório estiver público, informe `source`.

Não altere o ID de um projeto depois que links compartilháveis já estiverem em uso.

### Autor

**Isaías Fernandes Cedro**  
Desenvolvedor Full Stack na Usiminas

- E-mail: [i-isaias@hotmail.com](mailto:i-isaias@hotmail.com)
- LinkedIn: [Isaías Fernandes Cedro](https://www.linkedin.com/in/isaias-fernandes-ab81871a4)
