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
const status = p => p.demoURL ? t('Live demo','Demo publicada','Demo publicada') : t('Planned','Planejado','Previsto');
const place = p => translated(p.place,lang);
const description = p => translated(briefs[p.id]?.summary || p.summary,lang);
document.title = (project?.name || title) + ' · DevWorld';
if (!project) {
  view.innerHTML = `<p class="kicker">Isaías Fernandes Cedro</p><h1>${title}</h1><p class="lead">${t('Explore the projects behind the city.','Conheça os projetos por trás da cidade.','Descubre los proyectos de la ciudad.')}</p><div class="grid">${projects.map(p=>`<a class="card" href="${projectURL(p.id,lang)}"><small>${place(p)} · ${status(p)}</small><h2>${p.name}</h2><p>${description(p)}</p></a>`).join('')}</div>`;
} else {
  const brief = briefs[project.id];
  const isPublished = Boolean(project.demoURL);
  const featureList = brief && translated(brief.flow,lang).map(step => `<li>${step}</li>`).join('');
  const missing = !project.demoURL && !project.source
    ? t('The application and repository links will be added when available.','Os links da aplicação e do repositório serão adicionados quando estiverem disponíveis.','Los enlaces a la aplicación y al repositorio se añadirán cuando estén disponibles.')
    : !project.demoURL ? t('The application link will be added when available.','O link da aplicação será adicionado quando estiver disponível.','El enlace a la aplicación se añadirá cuando esté disponible.')
    : !project.source ? t('The repository link will be added when available.','O link do repositório será adicionado quando estiver disponível.','El enlace al repositorio se añadirá cuando esté disponible.') : '';
  view.innerHTML = `<p><a href="${projectURL(null,lang)}">${title}</a></p>
    <p class="kicker">${place(project)} · ${status(project)}</p>
    <h1>${project.name}</h1><p class="lead">${description(project)}</p>
    <div class="actions project-actions">
      ${project.demoURL ? `<a class="btn primary" href="${project.demoURL}">${t('Open application','Abrir aplicação','Abrir aplicación')}</a>` : ''}
      ${project.source ? `<a class="btn" href="${project.source}" target="_blank" rel="noopener noreferrer">${t('View repository','Ver repositório','Ver repositorio')}</a>` : ''}
      <a class="btn" href="./?visit=${project.id}&amp;lang=${lang}">${t('Visit building','Visitar prédio','Visitar edificio')}</a>
    </div>
    ${missing ? `<p class="availability">${missing}</p>` : ''}
    <section class="brief-section">
      <h2>${t('The problem','O problema','El problema')}</h2>
      <p>${brief ? translated(brief.problem,lang) : ''}</p>
    </section>
    <section class="brief-section">
      <h2>${isPublished ? t('How it works','Como funciona','Cómo funciona') : t('Planned workflow','Fluxo previsto','Flujo previsto')}</h2>
      <ol class="flow">${featureList || ''}</ol>
    </section>
    <section class="brief-section">
      <h2>${isPublished ? t('Engineering focus','Foco de engenharia','Enfoque de ingeniería') : t('Engineering challenge','Desafio de engenharia','Desafío de ingeniería')}</h2>
      <p>${brief ? translated(brief.challenge,lang) : translated(project.design,lang)}</p>
    </section>
    <section class="brief-section">
      <h2>${isPublished ? t('Technologies','Tecnologias','Tecnologías') : t('Planned technologies','Tecnologias previstas','Tecnologías previstas')}</h2>
      <p class="tags">${(isPublished ? project.stack : brief?.stack || project.stack).map(s=>`<span>${s}</span>`).join('')}</p>
    </section>`;

}
