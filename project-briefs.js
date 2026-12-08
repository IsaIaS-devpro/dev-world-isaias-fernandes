export const briefs = {
  'industrial-monitor': {
    summary: [
      'A real-time view of a simulated factory, connecting sensor readings to equipment health and actionable alerts.',
      'Uma visão em tempo real de uma fábrica simulada, conectando leituras de sensores à saúde dos equipamentos e a alertas.',
      'Una vista en tiempo real de una fábrica simulada, que conecta lecturas de sensores con el estado de los equipos y las alertas.'
    ],
    problem: [
      'Industrial teams need to notice unusual conditions early and understand what happened before a failure. This project explores that workflow using fictional equipment and data.',
      'Equipes industriais precisam perceber condições anormais cedo e entender o que aconteceu antes de uma falha. O projeto explora esse fluxo com equipamentos e dados fictícios.',
      'Los equipos industriales necesitan detectar condiciones anormales pronto y entender lo sucedido antes de una falla. El proyecto explora ese flujo con equipos y datos ficticios.'
    ],
    flow: [
      ['A simulator emits temperature and equipment status readings.', 'The Java API evaluates thresholds and records readings and alert transitions.', 'The dashboard receives updates and presents current status and event history.'],
      ['Um simulador envia leituras de temperatura e estado dos equipamentos.', 'A API Java avalia limites e registra leituras e mudanças de estado dos alertas.', 'O painel recebe atualizações e apresenta o estado atual e o histórico de eventos.'],
      ['Un simulador envía lecturas de temperatura y estado de los equipos.', 'La API Java evalúa umbrales y registra lecturas y cambios de estado de las alertas.', 'El panel recibe actualizaciones y presenta el estado actual y el historial de eventos.']
    ],
    challenge: [
      'Model alert transitions carefully so readings oscillating around a threshold do not create repeated alarms. Recovery can use a lower threshold.',
      'Modelar as mudanças de estado para que leituras oscilando perto do limite não gerem alertas repetidos. A recuperação pode usar um limite inferior.',
      'Modelar los cambios de estado para que las lecturas cerca del umbral no generen alertas repetidas. La recuperación puede usar un umbral inferior.'
    ],
    stack:['Java','Quarkus','Angular','PostgreSQL','WebSocket','Docker']
  },
  'commerce-orders': {
    summary: [
      'A commerce and order platform that follows a purchase from product selection through inventory reservation and simulated payment.',
      'Uma plataforma de comércio e pedidos que acompanha a compra da escolha dos produtos à reserva de estoque e ao pagamento simulado.',
      'Una plataforma de comercio y pedidos que sigue la compra desde la selección de productos hasta la reserva de inventario y el pago simulado.'
    ],
    problem: [
      'A successful checkout depends on several coordinated steps. The project explores stock consistency, order states and recovery when an operation fails.',
      'Uma compra depende da coordenação de várias etapas. O projeto explora consistência de estoque, estados do pedido e recuperação quando uma operação falha.',
      'Una compra depende de la coordinación de varias etapas. El proyecto explora consistencia de inventario, estados del pedido y recuperación ante fallas.'
    ],
    flow: [
      ['A customer chooses products and submits a cart.', 'The order is created and inventory is reserved before simulated payment.', 'The API records each order transition and releases reserved stock if simulated payment fails.'],
      ['O cliente escolhe produtos e envia o carrinho.', 'O pedido é criado e o estoque é reservado antes do pagamento simulado.', 'A API registra cada etapa do pedido e libera o estoque reservado quando o pagamento simulado falha.'],
      ['El cliente elige productos y envía el carrito.', 'Se crea el pedido y se reserva inventario antes del pago simulado.', 'La API registra cada etapa del pedido y libera el inventario reservado si falla el pago simulado.']
    ],
    challenge: [
      'Keep order and inventory changes consistent during checkout. Product rows are locked in a consistent order, and a failed payment releases stock in the same transaction.',
      'Manter pedido e estoque consistentes durante a compra. A API bloqueia os produtos em uma ordem definida e libera o estoque na mesma transação quando o pagamento falha.',
      'Mantener pedido e inventario consistentes durante la compra. La API bloquea los productos en un orden definido y libera el inventario en la misma transacción si falla el pago.'
    ],
    stack:['Java','Spring Boot','JDBC','Angular','TypeScript','PostgreSQL','Docker Compose']
  },
  'ai-document-assistant': {
    summary: [
      'A document assistant that helps users ask questions about a PDF and inspect the source passages used to build an answer.',
      'Um assistente de documentos para fazer perguntas sobre um PDF e conferir os trechos usados na construção da resposta.',
      'Un asistente de documentos para hacer preguntas sobre un PDF y consultar los fragmentos usados para elaborar la respuesta.'
    ],
    problem: [
      'Finding a specific answer in a long document takes time. The project explores retrieval-augmented generation (RAG) to connect an answer to supporting passages.',
      'Encontrar uma resposta específica em um documento extenso leva tempo. O projeto explora geração aumentada por recuperação (RAG) para conectar a resposta aos trechos que a sustentam.',
      'Encontrar una respuesta específica en un documento extenso lleva tiempo. El proyecto explora la generación aumentada por recuperación (RAG) para vincular la respuesta con sus fragmentos de apoyo.'
    ],
    flow: [
      ['A user uploads a PDF. The application extracts and divides the text into passages.', 'Embeddings are stored and compared through vector search to retrieve relevant passages.', 'An LLM receives the question and retrieved context, then returns an answer with source references.'],
      ['A pessoa envia um PDF. A aplicação extrai e divide o texto em trechos.', 'Embeddings são armazenados e comparados por busca vetorial para recuperar trechos relevantes.', 'Um modelo de linguagem recebe a pergunta e o contexto recuperado e retorna uma resposta com referências às fontes.'],
      ['La persona envía un PDF. La aplicación extrae y divide el texto en fragmentos.', 'Los embeddings se almacenan y comparan mediante búsqueda vectorial para recuperar fragmentos relevantes.', 'Un modelo de lenguaje recibe la pregunta y el contexto recuperado y devuelve una respuesta con referencias a las fuentes.']
    ],
    challenge: [
      'Choose useful passage sizes and show where evidence was found. When retrieved context is insufficient, the assistant should make that limitation clear.',
      'Escolher tamanhos úteis para os trechos e mostrar onde a evidência foi encontrada. Quando o contexto recuperado for insuficiente, o assistente deve deixar essa limitação clara.',
      'Elegir tamaños útiles para los fragmentos e indicar dónde se encontró la evidencia. Si el contexto recuperado es insuficiente, el asistente debe indicarlo.'
    ],
    stack:['Java','Spring Boot','Angular','PostgreSQL','pgvector','Apache PDFBox','OpenAI API','Docker Compose']
  },
  'data-performance-lab': {
    summary: [
      'An interactive lab for investigating how SQL queries, indexes and execution plans affect relational database performance.',
      'Um laboratório interativo para investigar como consultas SQL, índices e planos de execução afetam o desempenho de bancos relacionais.',
      'Un laboratorio interactivo para investigar cómo las consultas SQL, los índices y los planes de ejecución afectan al rendimiento de bases relacionales.'
    ],
    problem: [
      'A query that works on a small dataset can behave differently as data grows. This lab makes the effect of indexing and query design observable using fictional data.',
      'Uma consulta que funciona com poucos dados pode se comportar de outra forma quando o volume cresce. O laboratório torna observáveis os efeitos de índices e do desenho das consultas usando dados fictícios.',
      'Una consulta que funciona con pocos datos puede comportarse de otra forma cuando aumenta el volumen. El laboratorio muestra los efectos de los índices y del diseño de consultas con datos ficticios.'
    ],
    flow: [
      ['Generate a repeatable dataset and run a baseline query.', 'Inspect its execution plan and capture measurements.', 'Create or remove an index and compare the same query under the same conditions.'],
      ['Gerar uma massa de dados reproduzível e executar uma consulta inicial.', 'Inspecionar o plano de execução e registrar as medições.', 'Criar ou remover um índice e comparar a mesma consulta nas mesmas condições.'],
      ['Generar un conjunto de datos reproducible y ejecutar una consulta inicial.', 'Inspeccionar el plan de ejecución y registrar las mediciones.', 'Crear o eliminar un índice y comparar la misma consulta en las mismas condiciones.']
    ],
    challenge: [
      'Make comparisons reproducible and explain the trade-offs of an index, including its impact on writes and storage. Results depend on the dataset and environment.',
      'Tornar as comparações reproduzíveis e explicar os custos de um índice, inclusive em gravações e armazenamento. Os resultados dependem dos dados e do ambiente.',
      'Hacer reproducibles las comparaciones y explicar los costes de un índice, incluido su impacto en escrituras y almacenamiento. Los resultados dependen de los datos y del entorno.'
    ],
    stack:['Oracle Database Free','SQL','DBMS_XPLAN','JDBC','Java','Quarkus','Angular','Docker Compose']
  }
};
