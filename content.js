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
  "id": "electricidad",
  "category": {
    "es": "Neurociencia · Biofísica de membranas",
    "en": "Neuroscience · Membrane biophysics"
  },
  "title": {
    "es": "La electricidad dentro de nuestro cuerpo",
    "en": "The electricity inside our bodies"
  },
  "summary": {
    "es": "¿Cómo convierte nuestro cuerpo el movimiento de iones en señales que nos permiten sentir, pensar y movernos?",
    "en": "How does our body turn the movement of ions into signals that let us feel, think and move?"
  },
  "image": "assets/ion-channels-en.png",
  "alt": {
    "es": "Esquema de canales iónicos abiertos y cerrados",
    "en": "Diagram of open and closed ion channels"
  },
  "draft": false,
  "body": {
    "es": "Hay un campo de la neurociencia que me apasiona: la **biofísica de membranas**. Suena un poco místico, ¡y sí que lo es! Pero, en frijolitos, funciona así:\n\nExisten ciertas células de nuestro cuerpo capaces de generar y transmitir señales eléctricas, entre ellas las neuronas y las células musculares.\n\nPor un lado, las neuronas utilizan señales eléctricas y químicas para comunicarse entre ellas. Una célula le envía información a otra, esta se la comunica a otras neuronas y, eventualmente, el mensaje puede llegar a una célula muscular y generar una acción, como mover una parte de nuestro cuerpo.\n\nPor otro lado, las células musculares también utilizan esta electricidad, pero en su caso la actividad eléctrica desencadena procesos que permiten la contracción muscular y, junto con la posterior relajación, hacen posible el movimiento.\n\n[[figure:communication]]\n\n## ¿De dónde viene esta electricidad?\n\nA diferencia de la electricidad que circula por los cables de nuestros electrodomésticos, mediada por el movimiento de electrones, la electricidad de nuestras células está mediada principalmente por el movimiento de **iones**, es decir, átomos o moléculas que poseen una carga eléctrica positiva o negativa.\n\nAlgunos de los protagonistas de esta historia son el sodio (Na⁺), el potasio (K⁺), el calcio (Ca²⁺) y el cloruro (Cl⁻).\n\nPara entender cómo se genera esta electricidad, debemos recordar algo de nuestra clase básica de biología: la membrana celular.\n\nLa membrana celular es la estructura que separa el interior de una célula del medio que la rodea. Está compuesta por una doble capa de lípidos, principalmente fosfolípidos, en la que se encuentran diferentes tipos de proteínas.\n\nEsta membrana funciona como una barrera que permite mantener distintas concentraciones de iones dentro y fuera de la célula. Y es precisamente esta distribución desigual de iones, junto con una diferencia de voltaje a través de la membrana, la que nos lleva a uno de los conceptos más interesantes de la biofísica de membranas: el gradiente electroquímico.\n\n## El gradiente electroquímico: un concierto de iones\n\nEl movimiento neto de los iones a través de la membrana depende de dos componentes: el **gradiente de concentración**, que depende de las diferencias en la concentración de un ion entre dos lugares, y el **gradiente eléctrico**, que depende de la diferencia de potencial eléctrico entre esos dos lugares y de la carga del ion. La combinación de estos dos componentes es lo que conocemos como **gradiente electroquímico**.\n\nPero imaginemos algo mucho más cotidiano: estás en un concierto de tu cantante favorito.\n\nSeguramente encontrarás lugares mucho más llenos de personas que otros. Si estás en medio de una multitud, probablemente quieras desplazarte hacia un espacio menos congestionado, es decir, desde un lugar de mayor concentración hacia uno de menor concentración.\n\nSin embargo, existe otra fuerza que influye en tu decisión: tus ganas de estar cerca del escenario. Aunque haya menos personas en la parte posterior del concierto, seguramente no quieras alejarte demasiado de tu cantante favorito.\n\n[[figure:concert]]\n\nAlgo similar ocurre con los iones. Por un lado, tienden a difundirse desde lugares donde se encuentran en mayor concentración hacia lugares donde su concentración es menor. Por otro lado, al poseer una carga eléctrica, responden a las diferencias de potencial eléctrico.\n\nPor ejemplo, un ion con carga positiva, como el potasio (K⁺), tenderá a desplazarse hacia una región eléctricamente más negativa, siempre que exista una vía que permita su movimiento.\n\nEn ocasiones, estos dos componentes favorecen el movimiento en la misma dirección; en otras, se oponen entre sí. El balance entre ambos determina la dirección del flujo neto de los iones.\n\n## Los canales iónicos: las pequeñas puertas de nuestras células\n\nAhora bien, tenemos iones que pueden desplazarse siguiendo su gradiente electroquímico, pero hay un problema: no pueden atravesar libremente la capa lipídica de la membrana celular.\n\nAquí entran en escena unas proteínas fascinantes llamadas **canales iónicos**.\n\nPodemos imaginarlas como pequeñas puertas o túneles que atraviesan la membrana celular y permiten que determinados iones entren o salgan de la célula.\n\nCuando un canal se abre, los iones pueden desplazarse a favor de su gradiente electroquímico, generando una corriente eléctrica neta si existe una fuerza electroquímica que impulse ese movimiento. Cuando el canal se cierra, los iones ya no pueden pasar por esa vía.\n\n[[figure:channels]]\n\nAdemás, muchos de estos canales son selectivos: algunos permiten principalmente el paso de sodio, otros de potasio y otros de calcio, por ejemplo.\n\nLo verdaderamente fascinante es que estas pequeñas puertas pueden abrirse o cerrarse en respuesta a diferentes estímulos, como cambios de voltaje, la unión de determinadas moléculas o incluso fuerzas mecánicas.\n\nDe esta manera, las células pueden controlar su actividad eléctrica con una precisión extraordinaria.\n\nEn las neuronas, la apertura y el cierre coordinado de distintos canales iónicos permite generar señales eléctricas conocidas como **potenciales de acción**, que pueden propagarse a lo largo de la neurona y participar en la transmisión de información hacia otras células.\n\n## ¿Cómo estudiamos la electricidad de nuestras células?\n\nPara estudiar estos fenómenos, los científicos utilizan diferentes técnicas experimentales. Una de las más importantes, y personalmente una de mis favoritas, es el **patch-clamp**.\n\nEsta técnica utiliza una pequeñísima pipeta de vidrio que se pone en contacto con la membrana de una célula. A través de un electrodo conectado a esta pipeta, podemos registrar cambios de voltaje o medir las diminutas corrientes eléctricas producidas por el movimiento de iones.\n\nIncluso podemos estudiar, bajo determinadas condiciones experimentales, la actividad de un solo canal iónico.\n\n[[figure:patch-clamp]]\n\nEs increíble pensar que, utilizando una pipeta de vidrio y un equipo de registro, podemos estudiar algunos de los mecanismos fundamentales que hacen posible la comunicación entre las neuronas de nuestro cerebro.\n\nY es precisamente eso lo que más me apasiona de este campo: intentar descifrar cómo procesos que ocurren a una escala molecular contribuyen a funciones tan complejas como recordar dónde dejaste las llaves de tu casa, decidir si quieres comer helado de mora o de chocolate, o aprender nuevas palabras en otro idioma.\n\nDetrás de todas esas experiencias cotidianas hay miles de millones de neuronas comunicándose entre sí y, en la base de esa comunicación, encontramos algo tan aparentemente sencillo como el movimiento de partículas con carga eléctrica.",
    "en": "There is a field of neuroscience that I am passionate about: **membrane biophysics**. It sounds a little mysterious, and it really is! But in simple terms, here is how it works:\n\nCertain cells in our bodies can generate and transmit electrical signals, including neurons and muscle cells.\n\nNeurons use electrical and chemical signals to communicate with one another. One cell sends information to another, which passes it on to other neurons. Eventually, the message may reach a muscle cell and trigger an action, such as moving a part of our body.\n\nMuscle cells also use electricity, but in their case, electrical activity triggers processes that allow muscle contraction and, together with the subsequent relaxation, make movement possible.\n\n[[figure:communication]]\n\n## Where does this electricity come from?\n\nUnlike the electricity flowing through the cables of our household appliances, which is mediated by the movement of electrons, electricity in our cells is mediated primarily by the movement of **ions**, atoms or molecules that carry a positive or negative electrical charge.\n\nSome of the main characters in this story are sodium (Na⁺), potassium (K⁺), calcium (Ca²⁺), and chloride (Cl⁻).\n\nTo understand how this electricity is generated, we need to recall something from basic biology class: the cell membrane.\n\nThe cell membrane is the structure that separates the inside of a cell from its surroundings. It consists of a double layer of lipids, mainly phospholipids, containing different types of proteins.\n\nThis membrane acts as a barrier that helps maintain different concentrations of ions inside and outside the cell. This unequal distribution of ions, along with a voltage difference across the membrane, brings us to one of the most interesting concepts in membrane biophysics: the electrochemical gradient.\n\n## The electrochemical gradient: a concert of ions\n\nThe net movement of ions across the membrane depends on two components: the **concentration gradient**, which depends on differences in the concentration of an ion between two places, and the **electrical gradient**, which depends on the difference in electrical potential between those places and the charge of the ion. Together, these components form what we call the **electrochemical gradient**.\n\nBut let's imagine something much more familiar: you're at a concert by your favorite singer.\n\nYou'll probably find that some areas are much more crowded than others. If you're in the middle of a crowd, you might want to move to a less congested space, from an area of higher concentration to one of lower concentration.\n\nHowever, another force influences your decision: your desire to be close to the stage. Even if there are fewer people at the back of the venue, you probably don't want to get too far away from your favorite singer.\n\n[[figure:concert]]\n\nSomething similar happens with ions. On the one hand, they tend to diffuse from areas where they are more concentrated to areas where they are less concentrated. On the other hand, because they carry an electrical charge, they respond to differences in electrical potential.\n\nFor example, a positively charged ion, such as potassium (K⁺), will tend to move toward a region with a more negative electrical potential, provided there is a pathway for it to move.\n\nSometimes these two components favor movement in the same direction; other times, they oppose one another. Their balance determines the direction of the net flow of ions.\n\n## Ion channels: the little gates of our cells\n\nNow we have ions that can move along their electrochemical gradient, but there's a problem: they cannot freely cross the lipid layer of the cell membrane.\n\nThis is where some fascinating proteins called **ion channels** come into play.\n\nWe can imagine them as little gates or tunnels that span the cell membrane and allow certain ions to enter or leave the cell.\n\nWhen a channel opens, ions can move down their electrochemical gradient, generating a net electrical current if there is an electrochemical driving force. When the channel closes, ions can no longer pass through that pathway.\n\n[[figure:channels]]\n\nMany of these channels are also selective: some primarily allow sodium to pass through, others potassium, and others calcium, for example.\n\nWhat is truly fascinating is that these little gates can open or close in response to different stimuli, such as voltage changes, the binding of certain molecules, or even mechanical forces.\n\nIn this way, cells can control their electrical activity with extraordinary precision.\n\nIn neurons, the coordinated opening and closing of different ion channels makes it possible to generate electrical signals known as **action potentials**, which can travel along the neuron and contribute to the transmission of information to other cells.\n\n## How do we study the electricity in our cells?\n\nTo study these phenomena, scientists use a variety of experimental techniques. One of the most important, and personally one of my favorites, is **patch-clamp**.\n\nThis technique uses a tiny glass pipette that is brought into contact with the cell membrane. Through an electrode connected to the pipette, we can record changes in voltage or measure the tiny electrical currents produced by the movement of ions.\n\nUnder certain experimental conditions, we can even study the activity of a single ion channel.\n\n[[figure:patch-clamp]]\n\nIt's incredible to think that, using a glass pipette and recording equipment, we can study some of the fundamental mechanisms that make communication between neurons in our brains possible.\n\nAnd that's exactly what I love most about this field: trying to decipher how processes occurring on a molecular scale contribute to functions as complex as remembering where you left your house keys, deciding whether you want blackberry or chocolate ice cream, or learning new words in another language.\n\nBehind all these everyday experiences are billions of neurons communicating with one another, and at the heart of that communication we find something as seemingly simple as the movement of electrically charged particles."
  },
  "illustrations": [
    "communication",
    "concert",
    "channels",
    "patch-clamp"
  ],
  "references": [
    {
      "title": {
        "es": "Khan Academy · El potencial de membrana",
        "en": "Khan Academy · The membrane potential (Spanish)"
      },
      "url": "https://es.khanacademy.org/science/biology/human-biology/modal/a/the-membrane-potential",
      "description": {
        "es": "Introducción al potencial de membrana (español).",
        "en": "Introduction to membrane potential (Spanish)."
      }
    },
    {
      "title": {
        "es": "Khan Academy · Gradientes electroquímicos",
        "en": "Khan Academy · Electrochemical gradients (Spanish)"
      },
      "url": "https://es.khanacademy.org/science/ap-biology/cell-structure-and-function/facilitated-diffusion/v/electrochemical-gradient-and-secondary-active-transport",
      "description": {
        "es": "Video sobre gradientes electroquímicos y transporte (español).",
        "en": "Video on electrochemical gradients and transport (Spanish)."
      }
    },
    {
      "title": {
        "es": "OpenStax · How Neurons Communicate",
        "en": "OpenStax · How Neurons Communicate"
      },
      "url": "https://openstax.org/books/biology/pages/35-2-how-neurons-communicate",
      "description": {
        "es": "Capítulo abierto sobre la comunicación neuronal (inglés).",
        "en": "Open textbook chapter on neuronal communication (English)."
      }
    },
    {
      "title": {
        "es": "Allen Institute · Explore Patch-seq in the Lab",
        "en": "Allen Institute · Explore Patch-seq in the Lab"
      },
      "url": "https://alleninstitute.org/education-resources/explore-patch-seq-in-the-lab",
      "description": {
        "es": "Explora la técnica Patch-seq en el laboratorio (inglés).",
        "en": "Explore Patch-seq in the lab (English)."
      }
    },
    {
      "title": {
        "es": "Erwin Neher · Conferencia Nobel (1991)",
        "en": "Erwin Neher · Nobel Lecture (1991)"
      },
      "url": "https://www.nobelprize.org/uploads/2018/06/neher-lecture.pdf",
      "description": {
        "es": "Una lectura más avanzada sobre los canales iónicos y su estudio (inglés).",
        "en": "A more advanced reading on ion channels and their study (English)."
      }
    }
  ]
}
  ],
  gallery: [
    {id:"communication", image:"assets/neural-communication-en.png",
      title:{es:"De la neurona al movimiento",en:"From neuron to movement"},
      description:{es:"Una representación simplificada de la transmisión de señales entre neuronas y músculo esquelético.",en:"A simplified illustration of signal transmission between neurons and skeletal muscle."},
      alt:{es:"Neurona, neurona motora y músculo esquelético conectados por flechas",en:"Neuron, motor neuron, and skeletal muscle connected by arrows"},
      topic:{es:"Neurociencia",en:"Neuroscience"} },
    {id:"channels",image:"assets/ion-channels-en.png",
      title:{es:"Canales iónicos abiertos y cerrados",en:"Open and closed ion channels"},
      description:{es:"El paso de iones a través de una membrana celular depende, entre otros factores, del estado de sus canales.",en:"Ion movement across a cell membrane depends, among other factors, on the state of its channels."},
      alt:{es:"Canal iónico abierto y cerrado en una bicapa lipídica",en:"Open and closed ion channels within a lipid bilayer"},
      topic:{es:"Biofísica",en:"Biophysics"} },
    {"id": "concert", "image": "assets/electrochemical-gradient.png", "title": {"es": "Un concierto de iones", "en": "A concert of ions"}, "description": {"es": "Analogía del gradiente electroquímico: la concentración de personas favorece el desplazamiento hacia zonas menos llenas, mientras que la atracción hacia el escenario favorece la dirección opuesta.", "en": "An analogy for the electrochemical gradient: crowd density favors movement toward less crowded areas, while attraction to the stage favors the opposite direction."}, "alt": {"es": "Multitud en un concierto con flechas que ilustran dos fuerzas opuestas", "en": "Concert crowd with arrows illustrating opposing forces"}, "topic": {"es": "Biofísica", "en": "Biophysics"}},
    {"id": "patch-clamp", "image": "assets/patch-clamp.png", "title": {"es": "Patch-clamp: de la célula al registro eléctrico", "en": "Patch-clamp: from cell to electrical recording"}, "description": {"es": "Fotografía de microscopía de una célula durante patch-clamp y ejemplo de registro en current-clamp: una inyección de corriente desencadena potenciales de acción. Fotografía y registro de Camila Vergara. Se retiraron indicadores superpuestos de la imagen. Las escalas son ilustrativas, no calibradas a los datos originales.", "en": "Microscopy photograph of a cell during patch-clamp and an example of a current-clamp recording: a current injection triggers action potentials. Photograph and recording by Camila Vergara. Overlaid indicators were removed from the photograph. Scale bars are illustrative, not calibrated to the original data."}, "alt": {"es": "Célula con pipeta de patch-clamp junto a un registro de corriente y voltaje", "en": "Cell with a patch-clamp pipette alongside current and voltage traces"}, "topic": {"es": "Electrofisiología", "en": "Electrophysiology"}},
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