import { readLanguage, saveLanguage, translated, projectURL, studio } from './destinations.js';

const lang = readLanguage();
const t = (...values) => translated(values, lang);
const find = id => document.getElementById(id);
document.documentElement.lang = lang;
find('locale').value = lang;
find('locale').onchange = event => {
  const next = event.target.value;
  saveLanguage(next);
  const url = new URL(location.href);
  url.searchParams.set('lang', next);
  location.assign(url);
};
document.querySelector('.wordmark').href = './?lang=' + lang;
find('projects-link').textContent = t('Projects','Projetos','Proyectos');
find('projects-link').href = projectURL(null,lang);
find('studio-name').textContent = translated(studio.place,lang);
find('role').textContent = t('Junior Full Stack Developer at Usiminas','Desenvolvedor Full Stack Júnior na Usiminas','Desarrollador Full Stack Júnior en Usiminas');
find('intro').textContent = t(
  'I build software for industrial operations. My work connects Angular screens to Java APIs and Oracle procedures. I also help deploy those changes and investigate incidents when an application needs attention in production.',
  'Desenvolvo software para operações industriais. Meu trabalho conecta as telas em Angular às APIs Java e às rotinas Oracle. Também participo da implantação dessas mudanças e investigo incidentes quando uma aplicação precisa de atenção em produção.',
  'Desarrollo software para operaciones industriales. Mi trabajo conecta las pantallas de Angular con las APIs de Java y los procedimientos de Oracle. También participo en los despliegues e investigo incidencias en producción.'
);
find('email').textContent = t('Email me','Fale comigo','Escríbeme');
find('experience').textContent = t('Experience at Usiminas','Experiência na Usiminas','Experiencia en Usiminas');

const roles = [
  {
    dates:t('Jan 2026 – present','Jan. de 2026 – atual','Ene. de 2026 – actualidad'),
    title:t('Full Stack Developer','Desenvolvedor Full Stack','Desarrollador Full Stack'),
    details:t('Full time · Remote · Cubatão, São Paulo, Brazil','Tempo integral · Remoto · Cubatão, SP, Brasil','Jornada completa · Remoto · Cubatão, São Paulo, Brasil'),
    work:[
      t('I build and maintain Java APIs with Quarkus, Angular interfaces and Oracle SQL procedures. I work with internal teams and external partners on integrations between systems that support industrial processes.',
        'Crio e mantenho APIs Java com Quarkus, interfaces em Angular e procedures Oracle. Trabalho com equipes internas e parceiros externos nas integrações entre sistemas que sustentam processos industriais.',
        'Desarrollo y mantengo APIs Java con Quarkus, interfaces Angular y procedimientos Oracle. Colaboro con equipos internos y socios externos en integraciones para procesos industriales.'),
      t('I maintain build, validation and deployment pipelines in Azure DevOps, support applications on OpenShift and investigate production incidents tracked in BMC Helix.',
        'Mantenho pipelines de build, validação e deploy no Azure DevOps, acompanho aplicações no OpenShift e investigo incidentes de produção registrados no BMC Helix.',
        'Mantengo pipelines de compilación, validación y despliegue en Azure DevOps, doy soporte a aplicaciones en OpenShift e investigo incidencias de producción en BMC Helix.'),
      t('I use specifications to guide implementation and validation. AI agents, prompts and automated tests are part of my daily development workflow.',
        'Uso especificações para orientar a implementação e a validação. Agentes de IA, prompts e testes automatizados fazem parte do meu fluxo de desenvolvimento.',
        'Uso especificaciones para orientar la implementación y la validación. Los agentes de IA, los prompts y las pruebas automatizadas forman parte de mi trabajo diario.')
    ]
  },
  {
    dates:t('Feb 2025 – Jan 2026','Fev. de 2025 – jan. de 2026','Feb. de 2025 – ene. de 2026'),
    title:t('Systems Development Analyst Intern','Analista de Desenvolvimento de Sistemas','Analista de Desarrollo de Sistemas'),
    details:t('Internship · Assigned through Blend IT · Minas Gerais, Brazil','Estágio · Alocado pela Blend IT · Minas Gerais, Brasil','Prácticas · Asignación a través de Blend IT · Minas Gerais, Brasil'),
    work:[
      t('I developed integration APIs in Quarkus, migrated interfaces from Ionic to Angular and maintained Oracle PL/SQL procedures.',
        'Desenvolvi APIs de integração com Quarkus, migrei interfaces de Ionic para Angular e mantive procedures em Oracle PL/SQL.',
        'Desarrollé APIs de integración con Quarkus, migré interfaces de Ionic a Angular y mantuve procedimientos en Oracle PL/SQL.'),
      t('I created AI agents from scratch, from the initial prompts to the logic and tests. In a Scrum team, I also worked with GitFlow and SVN, automated deployments in Azure DevOps and handled requests in BMC Helix.',
        'Criei agentes de IA desde os primeiros prompts até a lógica e os testes. Em uma equipe Scrum, também usei GitFlow e SVN, automatizei entregas no Azure DevOps e atendi requisições no BMC Helix.',
        'Creé agentes de IA desde los primeros prompts hasta la lógica y las pruebas. En un equipo Scrum también trabajé con GitFlow y SVN, automaticé despliegues en Azure DevOps y atendí solicitudes en BMC Helix.')
    ]
  }
];
find('timeline').innerHTML = roles.map(role =>
  `<article class="position"><small>${role.dates}</small><h3>${role.title}</h3><p>${role.details}</p><ul>${role.work.map(line => `<li>${line}</li>`).join('')}</ul></article>`
).join('');
find('demo-context').textContent = t('Explore a planned project inspired by industrial software and equipment monitoring.','Conheça um projeto planejado inspirado em software industrial e monitoramento de equipamentos.','Descubre un proyecto previsto inspirado en el software industrial y la monitorización de equipos.');
find('demo-link').textContent = t('Explore the project','Conhecer o projeto','Ver el proyecto');
find('demo-link').href = projectURL('industrial-monitor',lang);
find('visit').textContent = t('Visit my studio in 3D','Visitar meu estúdio em 3D','Visitar mi estudio en 3D');
find('visit').href = './?visit='+studio.id+'&lang='+lang;

