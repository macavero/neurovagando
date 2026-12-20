/*
 * Neurovagando • contenido editable
 * Completa los enlaces públicos cuando estés lista. No incluyas datos privados.
 * Los campos vacíos se muestran como pendientes, no como enlaces inventados.
 */
window.NEUROVAGANDO = {
  contact: {
    email: "neurovagando@gmail.com",
    instagram: "https://www.instagram.com/camilavergarar/",
    youtube: "https://www.youtube.com/@Neurovagando",
    linkedin: "https://www.linkedin.com/in/camila-vergara-rodriguez/",
    calendly: "",
    whatsapp: ""
  },
  posts: [
    {
      id: "electricidad",
      category: {es:"Biofísica de membranas",en:"Membrane biophysics"},
      title: {es:"La electricidad dentro de nuestro cuerpo",en:"The electricity inside our bodies"},
      summary: {
        es:"¿Cómo convierte nuestro cuerpo el movimiento de iones en señales que nos permiten sentir, pensar y movernos?",
        en:"How does our body turn the movement of ions into signals that let us feel, think and move?"
      },
      image: "assets/ion-channels.png",
      alt: {es:"Esquema de un canal iónico abierto y otro cerrado",en:"Diagram of an open and a closed ion channel, with Spanish labels"},
      // Hasta que apruebes la entrada, se muestra como borrador.
      draft: true,
      body: {
        es: `Hay un campo de la neurociencia que me apasiona: la biofísica de membranas. Suena un poco místico, ¡y sí que lo es! Pero, en frijolitos, funciona así.

Existen células de nuestro cuerpo capaces de generar y transmitir señales eléctricas, entre ellas las neuronas y las células musculares. Las neuronas se comunican a través de señales eléctricas y químicas. Por ejemplo, una red de neuronas puede transmitir información hasta llegar a un músculo y desencadenar un movimiento.

## ¿De dónde viene esa electricidad?

La membrana celular separa el interior de una célula del exterior. A ambos lados se encuentran partículas con carga eléctrica llamadas iones, como el sodio (Na⁺), el potasio (K⁺) y el calcio (Ca²⁺).

Los canales iónicos son proteínas que permiten el paso selectivo de determinados iones a través de la membrana. Cuando se abren o se cierran, pueden modificar la diferencia de potencial eléctrico entre el interior y el exterior de la célula.

## De una señal al movimiento

En una célula muscular, los cambios eléctricos pueden activar procesos que aumentan el calcio dentro de la célula y desencadenan su contracción.

Una de las cosas fascinantes de la biofísica es que nos permite estudiar estos procesos desde el nivel molecular hasta el nivel de un organismo completo.`,
        en: `There is a field of neuroscience that fascinates me: membrane biophysics. It sounds a little mysterious, and it really is! But in simple terms, here is how it works.

Some cells in our bodies can generate and transmit electrical signals, including neurons and muscle cells. Neurons communicate through electrical and chemical signals. For example, a network of neurons can transmit information until it reaches a muscle and triggers a movement.

## Where does this electricity come from?

The cell membrane separates the inside of a cell from its surroundings. On both sides are electrically charged particles called ions, such as sodium (Na⁺), potassium (K⁺), and calcium (Ca²⁺).

Ion channels are proteins that selectively allow certain ions to cross the membrane. When they open or close, they can change the electrical potential difference between the inside and outside of the cell.

## From a signal to movement

In muscle cells, electrical changes can trigger processes that increase calcium inside the cell and initiate muscle contraction.

One fascinating thing about biophysics is that it lets us investigate these processes, from the molecular level to the level of an entire organism.`
      },
      illustrations: ["channels","communication"]
    }
  ],
  gallery: [
    {id:"communication", image:"assets/neural-communication.png",
      title:{es:"De la neurona al movimiento",en:"From neuron to movement"},
      description:{es:"Una representación simplificada de la transmisión de señales entre neuronas y músculo esquelético.",en:"A simplified illustration of signal transmission between neurons and skeletal muscle."},
      alt:{es:"Neurona, neurona motora y músculo esquelético conectados por flechas",en:"Neuron, motor neuron, and skeletal muscle connected by arrows; labels in Spanish"},
      topic:{es:"Neurociencia",en:"Neuroscience"} },
    {id:"channels",image:"assets/ion-channels.png",
      title:{es:"Canales iónicos abiertos y cerrados",en:"Open and closed ion channels"},
      description:{es:"El paso de iones a través de una membrana celular depende, entre otros factores, del estado de sus canales.",en:"Ion movement across a cell membrane depends, among other factors, on the state of its channels."},
      alt:{es:"Canal iónico abierto y cerrado en una bicapa lipídica",en:"Open and closed ion channels within a lipid bilayer; labels in Spanish"},
      topic:{es:"Biofísica",en:"Biophysics"} },
    {id:"lung-flowers",image:"assets/lungsflowers.webp",
      title:{es:"Pulmones en flor",en:"Lungs in bloom"},
      description:{es:"Ilustración por encargo que combina la anatomía pulmonar, flores y un colibrí en una composición botánica.",en:"A commissioned illustration combining lung anatomy, flowers, and a hummingbird in a botanical composition."},
      alt:{es:"Pulmones formados por ramas, hojas y flores de colores pastel, con un colibrí",en:"Lungs formed by branches, leaves, and pastel flowers, with a hummingbird"},
      topic:{es:"Ilustración por encargo",en:"Commissioned illustration"} }
  ],
  services: [
    {id:"tutoring",symbol:"✳",tone:"mint",title:{es:"Tutorías privadas",en:"Private tutoring"},
      description:{es:"Sesiones personalizadas para comprender biología, neurociencia, fisiología y conceptos de programación o estadística aplicada a las ciencias.",en:"Personalized sessions to understand biology, neuroscience, physiology, and scientific programming or statistics."},
      action:{es:"Consultar disponibilidad",en:"Ask about availability"},channels:["email","whatsapp","calendly","instagram","linkedin"]},
    {id:"illustration",symbol:"◈",tone:"peach",title:{es:"Ilustración científica",en:"Scientific illustration"},
      description:{es:"Ilustraciones, esquemas e infografías para material educativo, presentaciones, pósteres y comunicación de la ciencia.",en:"Illustrations, diagrams, and infographics for educational materials, presentations, posters, and science communication."},
      action:{es:"Consultar una comisión",en:"Discuss a commission"},channels:["email","instagram"]},
    {id:"mentoring",symbol:"◎",tone:"lavender",title:{es:"Mentoría académica",en:"Academic mentoring"},
      description:{es:"Conversaciones sobre investigación, formación científica, oportunidades académicas y desarrollo de habilidades.",en:"Conversations about research, scientific training, academic opportunities, and skill development."},
      action:{es:"Hablar sobre mentoría",en:"Ask about mentoring"},channels:["email","calendly","linkedin","instagram"]},
    {id:"data",symbol:"▥",tone:"blue",title:{es:"Datos y visualización",en:"Data and visualization"},
      description:{es:"Orientación para explorar datos biológicos, interpretar resultados y comunicar hallazgos mediante visualizaciones.",en:"Guidance on exploring biological data, interpreting results, and communicating findings through visualizations."},
      action:{es:"Consultar un proyecto",en:"Discuss a project"},channels:["email","calendly","linkedin","instagram"]}
  ],
  resources: [
    {title:"Allen Brain Map",url:"https://portal.brain-map.org/",type:{es:"Datos y atlas",en:"Data & atlases"},description:{es:"Recursos y conjuntos de datos abiertos sobre el cerebro.",en:"Open brain research resources and datasets."}},
    {title:"Neuroscience Online",url:"https://nba.uth.tmc.edu/neuroscience/",type:{es:"Libro de texto",en:"Textbook"},description:{es:"Libro de texto abierto de neurociencia de UTHealth.",en:"An open neuroscience textbook from UTHealth."}},
    {title:"PubMed",url:"https://pubmed.ncbi.nlm.nih.gov/",type:{es:"Literatura científica",en:"Scientific literature"},description:{es:"Base de datos para buscar publicaciones biomédicas.",en:"A database for searching biomedical literature."}},
    {title:"OpenStax",url:"https://openstax.org/",type:{es:"Aprendizaje",en:"Learning"},description:{es:"Libros de texto abiertos para explorar biología y anatomía.",en:"Open textbooks to explore biology and anatomy."}},
    {title:"Human Brain Project – EBRAINS",url:"https://www.ebrains.eu/",type:{es:"Neuroinformática",en:"Neuroinformatics"},description:{es:"Infraestructura digital, herramientas y datos para la neurociencia.",en:"Digital infrastructure, tools and data for neuroscience."}}
  ]
};