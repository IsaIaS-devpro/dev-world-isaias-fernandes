import { briefs } from './project-briefs.js';
import { projects, translated, readLanguage, saveLanguage, projectURL } from './destinations.js';

const lang = readLanguage();
const t = (...values) => translated(values,lang);
const view = document.querySelector('#view');
const locale = document.querySelector('#locale');
locale.value = lang;
locale.onchange = () => {
  saveLanguage(locale.value);
  const url = new URL(location.href);
  url.searchParams.set('lang',locale.value);
  location.assign(url);
};
document.documentElement.lang = lang;
const city = document.querySelector('#city');
city.textContent = t('Explore the city','Explorar a cidade','Explorar la ciudad');
city.href = './?lang='+lang;
document.querySelector('.wordmark').href = city.href;
const profileLink = document.createElement('a');
profileLink.href = './about.html?lang=' + lang;
profileLink.textContent = t('About Isaías','Sobre o Isaías','Sobre Isaías');
city.before(profileLink);
const title = t('Project directory','Guia de projetos','Guía de proyectos');
const id = new URLSearchParams(location.search).get('project');
const project = projects.find(p=>p.id===id);
const status = p => p.demoURL ? t('Live demo','Demo publicada','Demo publicada') : '';
const place = p => translated(p.place,lang);
const description = p => translated(briefs[p.id]?.summary || p.summary,lang);
document.title = (project?.name || title) + ' · DevWorld';
if (!project) {
  view.innerHTML = `<p class="kicker">Isaías Fernandes Cedro</p><h1>${title}</h1><p class="lead">${t('Explore the projects behind the city.','Conheça os projetos por trás da cidade.','Descubre los proyectos de la ciudad.')}</p><div class="grid">${projects.map(p=>`<a class="card" href="${projectURL(p.id,lang)}"><img class="card-preview" src="./assets/projects/${p.id}.jpg" alt="" loading="lazy"><small>${place(p)}${status(p) ? ' · ' + status(p) : ''}</small><h2>${p.name}</h2><p>${description(p)}</p></a>`).join('')}</div>`;
} else {
  const brief = briefs[project.id];
  const isPublished = Boolean(project.demoURL);
  const featureList = brief && translated(brief.flow,lang).map(step => `<li>${step}</li>`).join('');
  view.innerHTML = `<p><a href="${projectURL(null,lang)}">${title}</a></p>
    <p class="kicker">${place(project)}${status(project) ? ' · ' + status(project) : ''}</p>
    <h1>${project.name}</h1><p class="lead">${description(project)}</p>
    <div class="actions project-actions">
      ${project.demoURL ? `<a class="btn primary" href="${project.demoURL}">${t('Open application','Abrir aplicação','Abrir aplicación')}</a>` : ''}
      ${project.source ? `<a class="btn" href="${project.source}" target="_blank" rel="noopener noreferrer">${t('View repository','Ver repositório','Ver repositorio')}</a>` : ''}
      <a class="btn" href="./?visit=${project.id}&amp;lang=${lang}">${t('Visit building','Visitar prédio','Visitar edificio')}</a>
    </div>
    <figure class="project-preview">
      <a href="./assets/projects/${project.id}.jpg" target="_blank" rel="noopener noreferrer" aria-label="${t('View full screenshot of','Ver captura completa de','Ver captura completa de')} ${project.name}">
        <img src="./assets/projects/${project.id}.jpg" alt="${t('Screenshot of','Captura de tela de','Captura de pantalla de')} ${project.name}" loading="lazy">
      </a>
      <figcaption>${t('Application screenshot · Open full image','Captura da aplicação · Abrir imagem completa','Captura de la aplicación · Abrir imagen completa')}</figcaption>
    </figure>
    <section class="brief-section">
      <h2>${t('The problem','O problema','El problema')}</h2>
      <p>${brief ? translated(brief.problem,lang) : ''}</p>
    </section>
    <section class="brief-section">
      <h2>${t('How it works','Como funciona','Cómo funciona')}</h2>
      <ol class="flow">${featureList || ''}</ol>
    </section>
    <section class="brief-section">
      <h2>${isPublished ? t('Engineering focus','Foco de engenharia','Enfoque de ingeniería') : t('Engineering challenge','Desafio de engenharia','Desafío de ingeniería')}</h2>
      <p>${brief ? translated(brief.challenge,lang) : translated(project.design,lang)}</p>
    </section>
    <section class="brief-section">
      <h2>${t('Technologies','Tecnologias','Tecnologías')}</h2>
      <p class="tags">${(brief?.stack || project.stack).map(s=>`<span>${s}</span>`).join('')}</p>
    </section>`;

}
