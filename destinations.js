// Shared by the street signs, driving prompts, map and static project pages.
export const languages = ['en','pt','es'];
export const translated = (entries, lang) => entries[languages.indexOf(lang)] ?? entries[0];
export const projects = [
  {id:'industrial-monitor',name:'Industrial Monitor',building:0,x:13,z:-5.5,
   place:['Factory','Fábrica','Fábrica'], stack:['Java','Quarkus','Angular','PostgreSQL','WebSocket','Docker Compose'],
   summary:['Follow a simulated machine through a temperature alarm and recovery.','Acompanhe uma máquina simulada durante um alarme de temperatura e sua recuperação.','Sigue una máquina simulada durante una alarma de temperatura y su recuperación.'],
   design:['Simulated sensors send readings to a Java API, which evaluates alerts and stores events for a real-time dashboard.','Sensores simulados enviam leituras a uma API Java, que avalia alertas e registra eventos para um painel em tempo real.','Sensores simulados envían lecturas a una API Java, que evalúa alertas y registra eventos para un panel en tiempo real.']},
  {id:'commerce-orders',name:'Commerce & Orders',building:2,x:-14,z:-5.5,
   place:['Warehouse','Armazém','Almacén'],stack:['Java','Spring Boot','JDBC','Angular','TypeScript','PostgreSQL','Docker Compose'],
   summary:['Track an order from the storefront to stock reservation.','Acompanhe um pedido da loja até a reserva de estoque.','Sigue un pedido desde la tienda hasta la reserva de inventario.'],
   design:['Order creation, stock reservation and inventory release after simulated payment failure.','Criação de pedidos, reserva de estoque e liberação do estoque após falha no pagamento simulado.','Creación de pedidos, reserva de inventario y liberación tras un fallo de pago simulado.']},
  {id:'ai-document-assistant',name:'AI Document Assistant',building:4,x:14,z:6.5,
   place:['Library','Biblioteca','Biblioteca'],stack:['Java','Spring Boot','Angular','PostgreSQL','pgvector','Apache PDFBox','OpenAI API','Docker Compose'],
   summary:['Ask a question about a document and inspect the passage behind the answer.','Faça uma pergunta sobre um documento e confira o trecho que fundamenta a resposta.','Haz una pregunta sobre un documento y consulta el pasaje que respalda la respuesta.'],
   design:['PDF ingestion, semantic retrieval and answers with page references.','Leitura de PDFs, busca semântica e respostas com referências de página.','Lectura de PDF, búsqueda semántica y respuestas con referencias de página.']},
  {id:'data-performance-lab',name:'Data Performance Lab',building:5,x:28,z:6.5,
   place:['Data center','Centro de dados','Centro de datos'],stack:['Oracle Database Free','SQL','DBMS_XPLAN','JDBC','Java','Quarkus','Angular','Docker Compose'],
   summary:['Compare query plans before and after adding an index.','Compare planos de execução antes e depois de criar um índice.','Compara planes de ejecución antes y después de crear un índice.'],
   design:['A repeatable dataset, query timings and Oracle execution plans.','Dados reproduzíveis, medições de consulta e planos de execução Oracle.','Datos reproducibles, mediciones de consultas y planes de ejecución Oracle.']}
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
