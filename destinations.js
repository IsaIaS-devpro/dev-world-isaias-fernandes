// Shared by the street signs, driving prompts, map and static project pages.
export const languages = ['en','pt','es'];
export const translated = (entries, lang) => entries[languages.indexOf(lang)] ?? entries[0];
export const projects = [
  {id:'industrial-monitor',name:'Industrial Monitor',building:0,x:13,z:-5.5,
   place:['Factory','Fábrica','Fábrica'], stack:['Java','Quarkus','Angular','PostgreSQL','WebSocket'],
   summary:['Follow a simulated machine through a temperature alarm and recovery.','Acompanhe uma máquina simulada durante um alarme de temperatura e sua recuperação.','Sigue una máquina simulada durante una alarma de temperatura y su recuperación.'],
   design:['Planned architecture: simulated sensors send readings to a Java API, which evaluates alerts and stores events for a real-time dashboard.','Arquitetura planejada: sensores simulados enviam leituras a uma API Java, que avalia alertas e registra eventos para um painel em tempo real.','Arquitectura prevista: sensores simulados envían lecturas a una API Java, que evalúa alertas y registra eventos para un panel en tiempo real.']},
  {id:'commerce-orders',name:'Commerce & Orders',building:2,x:-14,z:-5.5,
   place:['Warehouse','Armazém','Almacén'],stack:['Java','PostgreSQL','Messaging'],
   summary:['Track an order from the storefront to stock reservation.','Acompanhe um pedido da loja até a reserva de estoque.','Sigue un pedido desde la tienda hasta la reserva de inventario.'],
   design:['Planned scope: order creation, stock reservation and safe retry after a failed payment.','Escopo planejado: criação de pedidos, reserva de estoque e nova tentativa após falha de pagamento.','Alcance previsto: pedidos, reserva de inventario y reintentos tras un fallo de pago.']},
  {id:'ai-document-assistant',name:'AI Document Assistant',building:4,x:14,z:6.5,
   place:['Library','Biblioteca','Biblioteca'],stack:['Java','RAG','pgvector'],
   summary:['Ask a question about a document and inspect the passage behind the answer.','Faça uma pergunta sobre um documento e confira o trecho que fundamenta a resposta.','Haz una pregunta sobre un documento y consulta el pasaje que respalda la respuesta.'],
   design:['Planned scope: PDF ingestion, semantic retrieval and answers with page references.','Escopo planejado: leitura de PDFs, busca semântica e respostas com referências de página.','Alcance previsto: lectura de PDF, búsqueda semántica y respuestas con referencias de página.']},
  {id:'data-performance-lab',name:'Data Performance Lab',building:5,x:28,z:6.5,
   place:['Data center','Centro de dados','Centro de datos'],stack:['SQL','Indexes','Query plans'],
   summary:['Compare query plans before and after adding an index.','Compare planos de execução antes e depois de criar um índice.','Compara planes de ejecución antes y después de crear un índice.'],
   design:['Planned scope: a repeatable dataset, measured queries and an explanation of each change.','Escopo planejado: dados reproduzíveis, consultas medidas e explicação de cada mudança.','Alcance previsto: datos reproducibles, consultas medidas y explicación de cada cambio.']}
];
export const studio = {
  id:'isaias-studio', name:'Isaías Fernandes', building:6, x:-14, z:6.5,
  place:["Isaías’s Studio","Estúdio do Isaías","Estudio de Isaías"]
};
export const destinations = [...projects, studio];
export function destinationURL(id,lang) {
  if(id === studio.id) return './about.html?lang=' + lang;
  return projectURL(id,lang);
}
export function projectURL(id,lang) {
  const dest = new URL('./projects.html', location.href);
  if (id) dest.searchParams.set('project',id);
  dest.searchParams.set('lang',lang);
  return dest.href;
}
export function readLanguage() {
  const query = new URLSearchParams(location.search).get('lang');
  let stored;
  try { stored=localStorage.getItem('devworld-language'); } catch {}
  return [query,stored].find(value=>languages.includes(value)) || 'en';
}
export function saveLanguage(lang) {
  try { localStorage.setItem('devworld-language',lang); } catch {}
}
