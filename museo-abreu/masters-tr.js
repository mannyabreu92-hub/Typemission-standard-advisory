// The museum's translation of "Foundations" (masters.js) into Spanish and French. The book is written in English;
// the page shows these in Spanish and French, says they are the museum's translation, and offers the original.
// Per master: [headline, line, paragraphs, closing lines]. Captions stay as printed (they name the works).
const MASTERS_TR = {
  es: {
    bonilla: ['La pintura como construcción de nación', 'Dominicano, 1820–1901', [
      'Alejandro Bonilla transformó la pintura en un instrumento de conciencia nacional. Sus composiciones surgen de un momento en que la representación funcionaba no solo como estética, sino como la construcción visual de la identidad misma. En su obra, la figura deja de existir como sujeto aislado y pasa a formar parte de una narrativa colectiva ligada a la formación de la nación dominicana.',
      'Sus pinturas se organizan mediante claridad, jerarquía y afirmación simbólica. Cada gesto sirve a la necesidad de definir una imagen cultural capaz de sostener un proyecto histórico.'],
      'No representa una nación.\nLa formula.'],
    'rodriguez-urdaneta': ['El arte como sistema', 'Dominicano, 1870–1933', [
      'Abelardo Rodríguez Urdaneta amplió el papel del artista más allá de la producción, hacia la construcción de un campo artístico. Su práctica integró escultura, fotografía, pedagogía y desarrollo institucional en una visión unificada en la que el arte funcionaba no solo como objeto, sino como estructura.',
      'Su importancia no reside solo en lo que creó, sino en las condiciones que ayudó a establecer para las generaciones futuras. A través de la educación y la formación cultural, convirtió la práctica artística en un sistema capaz de sostener continuidad y crecimiento.'],
      'No solo crea imágenes.\nCrea condiciones.'],
    'woss-y-gil': ['La modernidad como acto pedagógico', 'Dominicana, 1890–1985', [
      'Celeste Woss y Gil introdujo la modernidad en el arte dominicano no solo como estilo, sino como transformación intelectual. Su obra y su enseñanza establecieron una ruptura mediante la cual la pintura se vinculó con nuevas formas de pensamiento visual y conceptual.',
      'Su influencia va más allá de su propia producción. Al formar artistas capaces de cuestionar las convenciones heredadas, contribuyó al surgimiento de un lenguaje artístico más abierto y crítico en el contexto dominicano.'],
      'No enseña a pintar.\nEnseña a ver.'],
    colson: ['La forma como disciplina', 'Dominicano, 1901–1975', [
      'Jaime Colson introdujo rigor, orden y conciencia estructural en el modernismo dominicano. Su obra estableció un diálogo entre las tradiciones de la vanguardia europea y la necesidad de construir un lenguaje visual propio, arraigado en la identidad local.',
      'En sus pinturas, la forma nunca es decorativa. Cada elemento responde a una lógica interna que organiza la composición con disciplina y precisión, convirtiendo la pintura en un ejercicio de coherencia formal.'],
      'No expresa.\nOrganiza.'],
    cruz: ['La forma como memoria estructural', 'Dominicano, 1925–2006', [
      'Gaspar Mario Cruz transformó la escultura en una estructura de memoria. Su obra no se apoya en la descripción, la anécdota ni la representación, sino en la construcción de formas simbólicas capaces de condensar la identidad en un lenguaje visual esencial. Mediante la reducción, la repetición y la claridad estructural, estableció uno de los vocabularios escultóricos más coherentes del arte dominicano.',
      'Sus figuras no narran la historia.\nLa preservan.',
      'La fuerza de su obra reside en su capacidad de transformar la materia en permanencia. Cada volumen está despojado de lo superfluo, cada gesto reducido a lo necesario. Lo que queda no es la imagen de una cultura, sino la arquitectura mediante la cual esa cultura puede seguir siendo recordada, reinterpretada y sostenida.'],
      'No esculpe figuras.\nConstruye memoria.'],
    suro: ['La ruptura como conciencia', 'Dominicano, 1917–1997', [
      'Darío Suro desplazó la pintura hacia un campo crítico y experimental. Su obra rechaza la estabilidad e introduce la tensión como condición esencial del lenguaje artístico, llevando la imagen más allá de la comodidad y la convención.',
      'En sus pinturas, la representación se vuelve inestable y abre espacio al cuestionamiento, la fragmentación y el desplazamiento conceptual. La pintura deja de afirmar certezas y se convierte en una forma activa de interrogación.'],
      'No representa.\nInterroga.'],
    ledesma: ['La imagen como expansión poética', 'Dominicana, 1924–1999', [
      'Clara Ledesma abrió la pintura dominicana hacia lo simbólico y lo poético. Su obra abandona la representación literal en favor de imágenes que operan en un espacio de imaginación, memoria y resonancia emocional.',
      'El color y la forma se transforman en elementos de un lenguaje que no busca describir la realidad directamente, sino sugerir dimensiones invisibles más allá del mundo visible.'],
      'No define.\nEvoca.'],
    giudicelli: ['La materia como lenguaje', 'Dominicano, 1921–1965', [
      'Paul Giudicelli convirtió la condición material de la pintura en un componente central del significado. La superficie dejó de funcionar como soporte pasivo y se convirtió en un campo activo de experimentación y construcción.',
      'Mediante la textura, el ensamblaje y la intervención material, su obra amplió las posibilidades del modernismo dominicano más allá de la representación, hacia la estructura física de la obra misma.'],
      'No pinta formas.\nConstruye superficies activas.'],
    pichardo: ['La figura como intensidad', 'Dominicano, 1929–1984', [
      'Eligio Pichardo cargó la pintura de fuerza emocional y psicológica. Sus figuras nunca son estáticas ni decorativas; surgen, en cambio, como tensiones suspendidas entre el gesto, la distorsión y la confrontación.',
      'Mediante la intensidad expresiva, su obra transforma la figura humana en un lugar de energía e inestabilidad donde la pintura se vuelve inseparable del impacto emocional.'],
      'No representa cuerpos.\nActiva presencias.'],
    oviedo: ['La pintura como conciencia histórica', 'Dominicano, 1924–2015', [
      'Ramón Oviedo elevó la pintura a una reflexión monumental sobre la historia, la política y la humanidad colectiva. Su obra articula la memoria mediante composiciones poderosas, cargadas de fuerza emocional y simbólica.',
      'En sus pinturas, la imagen se convierte en un acto de conciencia histórica donde el sufrimiento, la resistencia y la dignidad adquieren permanencia visual a través de la escala y la intensidad.'],
      'No ilustra la historia.\nLa encarna.'],
    tovar: ['El inconsciente como sistema', 'Dominicano, 1942–2020', [
      'Iván Tovar transformó el surrealismo en un lenguaje profundamente personal y autónomo. Su obra no reproduce la lógica de un movimiento; reconstruye la realidad mediante sistemas regidos por el inconsciente, el desplazamiento y la metamorfosis.',
      'Las formas flotan, se disuelven y se reorganizan en composiciones donde el orden racional pierde estabilidad y lo invisible se vuelve estructuralmente presente.'],
      'No describe la realidad.\nConstruye lo invisible.'],
    'hernandez-ortega': ['La imagen como conflicto interior', 'Dominicano, 1926–1979', [
      'Gilberto Hernández Ortega introdujo la tensión psicológica como eje central de la pintura dominicana. Sus figuras se fragmentan, se distorsionan y se desestabilizan en composiciones marcadas por el conflicto emocional y la inquietud existencial.',
      'La imagen ya no busca armonía ni resolución. En cambio, la pintura se convierte en un espacio donde la inestabilidad interior adquiere forma visible e intensidad simbólica.'],
      'No representa sujetos.\nExpone estados.'],
    bido: ['El color como identidad', 'Dominicano, 1936–2011', [
      'Cándido Bidó construyó un lenguaje visual en el que el color no funciona como decoración, sino como identidad misma. Mediante sistemas cromáticos altamente codificados, su obra redefinió la percepción del imaginario caribeño en el arte dominicano.',
      'Sus pinturas transforman la vida cotidiana en estructura simbólica, permitiendo que el color se convierta en vehículo de afirmación cultural y reconocimiento colectivo.'],
      'No ilustra lo dominicano.\nLo codifica.'],
    balcacer: ['El símbolo como activación cultural', 'Dominicana, n. 1930', [
      'Ada Balcácer integró la espiritualidad, el ritual y la identidad afrocaribeña en un lenguaje visual simbólico arraigado en la conciencia cultural. Sus figuras funcionan no solo como representaciones, sino como signos activos dentro de un sistema más amplio de significado.',
      'Mediante el gesto, el color y el simbolismo, su obra transforma la memoria cultural en una presencia visual perdurable.'],
      'No representa la cultura afrocaribeña.\nLa activa.'],
    'pena-defillo': ['La pintura como introspección', '', [
      'Fernando Peña Defilló transformó la pintura en un espacio de reflexión e indagación filosófica. Su obra aleja la figura de la certeza narrativa y la lleva hacia estados de contemplación, ambigüedad y conciencia.',
      'En sus composiciones, la forma no opera como descripción, sino como vehículo del pensamiento, permitiendo que la imagen funcione como una estructura introspectiva.'],
      'No muestra.\nReflexiona.'],
    coda: 'El arte dominicano no es una promesa.\nEs una estructura en consolidación.',
    intro: ['La selección que sigue no opera como un catálogo, sino como un campo estructurado de posiciones artísticas. Cada artista incluido en este volumen ha sido considerado dentro de un marco que valora no solo la producción, sino la coherencia, la dirección y la capacidad de contribuir a un discurso cultural más amplio.\nEsta no es una lista definida por la visibilidad o la tendencia.\nEs una construcción.',
      'Una selección moldeada por la necesidad de situar el arte contemporáneo dominicano en un contexto internacional donde convergen identidad, lenguaje y mercado.',
      'Los artistas aquí presentados no son simplemente parte de una escena *representan un momento de consolidación. Una generación cuya obra opera con suficiente claridad, coherencia y fuerza formal para ser considerada dentro del marco del coleccionismo contemporáneo.*',
      'Esto no es una sugerencia.\nEs un punto de referencia.',
      'Cada cuerpo de obra funciona como una declaración individual, aunque todos operan dentro de un campo más amplio donde el significado se extiende más allá de la imagen inmediata.',
      'Lo que surge aquí no es una compilación de nombres, sino un sistema en movimiento *un espacio donde prácticas distintas coexisten, se desafían entre sí y amplían las posibilidades del arte contemporáneo dominicano.*',
      'Esta selección es también el resultado de un compromiso directo. Los artistas incluidos en este volumen han sido abordados no desde la distancia, sino mediante la observación sostenida, las visitas al taller, el diálogo y el análisis a largo plazo de sus procesos y trayectorias.',
      'Incluso en el caso de artistas que ya no viven, su presencia sigue activa a través de la circulación continua, la influencia y la relevancia en el mercado de su obra.',
      'Esta publicación no pretende ser completa.', 'Es un punto de partida.',
      'Porque toda estructura seria debe permanecer abierta a la revisión, la expansión y la reinvención.'],
  },
  fr: {
    bonilla: ['La peinture comme construction de la nation', 'Dominicain, 1820–1901', [
      'Alejandro Bonilla a fait de la peinture un instrument de conscience nationale. Ses compositions naissent d’un moment où la représentation ne relevait pas seulement de l’esthétique, mais de la construction visuelle de l’identité elle-même. Dans son œuvre, la figure cesse d’exister comme sujet isolé et s’inscrit dans un récit collectif lié à la formation de la nation dominicaine.',
      'Ses tableaux s’organisent par la clarté, la hiérarchie et l’affirmation symbolique. Chaque geste sert la nécessité de définir une image culturelle capable de soutenir un projet historique.'],
      'Il ne dépeint pas une nation.\nIl la formule.'],
    'rodriguez-urdaneta': ['L’art comme système', 'Dominicain, 1870–1933', [
      'Abelardo Rodríguez Urdaneta a étendu le rôle de l’artiste au-delà de la production, vers la construction d’un champ artistique. Sa pratique a réuni sculpture, photographie, pédagogie et développement institutionnel dans une vision unifiée où l’art fonctionnait non seulement comme objet, mais comme structure.',
      'Son importance tient non seulement à ce qu’il a créé, mais aux conditions qu’il a contribué à établir pour les générations futures. Par l’éducation et la formation culturelle, il a fait de la pratique artistique un système capable d’assurer continuité et croissance.'],
      'Il ne crée pas seulement des images.\nIl crée des conditions.'],
    'woss-y-gil': ['La modernité comme acte pédagogique', 'Dominicaine, 1890–1985', [
      'Celeste Woss y Gil a introduit la modernité dans l’art dominicain non seulement comme style, mais comme transformation intellectuelle. Son œuvre et son enseignement ont ouvert une rupture par laquelle la peinture s’est liée à de nouvelles formes de pensée visuelle et conceptuelle.',
      'Son influence dépasse sa propre production. En formant des artistes capables de questionner les conventions héritées, elle a contribué à l’émergence d’un langage artistique plus ouvert et plus critique dans le contexte dominicain.'],
      'Elle n’enseigne pas à peindre.\nElle enseigne à voir.'],
    colson: ['La forme comme discipline', 'Dominicain, 1901–1975', [
      'Jaime Colson a introduit la rigueur, l’ordre et la conscience structurelle dans le modernisme dominicain. Son œuvre a établi un dialogue entre les traditions de l’avant-garde européenne et la nécessité de construire un langage visuel propre, enraciné dans l’identité locale.',
      'Dans ses tableaux, la forme n’est jamais décorative. Chaque élément répond à une logique interne qui organise la composition avec discipline et précision, faisant de la peinture un exercice de cohérence formelle.'],
      'Il n’exprime pas.\nIl organise.'],
    cruz: ['La forme comme mémoire structurelle', 'Dominicain, 1925–2006', [
      'Gaspar Mario Cruz a fait de la sculpture une structure de mémoire. Son œuvre ne repose ni sur la description, ni sur l’anecdote, ni sur la représentation, mais sur la construction de formes symboliques capables de condenser l’identité en un langage visuel essentiel. Par la réduction, la répétition et la clarté structurelle, il a établi l’un des vocabulaires sculpturaux les plus cohérents de l’art dominicain.',
      'Ses figures ne racontent pas l’histoire.\nElles la préservent.',
      'La force de son œuvre réside dans sa capacité à transformer la matière en permanence. Chaque volume est dépouillé de l’excès, chaque geste réduit à la nécessité. Ce qui reste n’est pas l’image d’une culture, mais l’architecture par laquelle cette culture peut continuer d’être remémorée, réinterprétée et soutenue.'],
      'Il ne sculpte pas des figures.\nIl construit la mémoire.'],
    suro: ['La rupture comme conscience', 'Dominicain, 1917–1997', [
      'Darío Suro a déplacé la peinture vers un champ critique et expérimental. Son œuvre rejette la stabilité et introduit la tension comme condition essentielle du langage artistique, poussant l’image au-delà du confort et de la convention.',
      'Dans ses tableaux, la représentation devient instable et ouvre un espace au questionnement, à la fragmentation et au déplacement conceptuel. La peinture cesse d’affirmer des certitudes et devient une forme active d’interrogation.'],
      'Il ne représente pas.\nIl interroge.'],
    ledesma: ['L’image comme expansion poétique', 'Dominicaine, 1924–1999', [
      'Clara Ledesma a ouvert la peinture dominicaine au symbolique et au poétique. Son œuvre abandonne la représentation littérale au profit d’images qui opèrent dans un espace d’imagination, de mémoire et de résonance émotionnelle.',
      'La couleur et la forme deviennent les éléments d’un langage qui ne cherche pas à décrire directement la réalité, mais à suggérer des dimensions invisibles au-delà du monde visible.'],
      'Elle ne définit pas.\nElle évoque.'],
    giudicelli: ['La matière comme langage', 'Dominicain, 1921–1965', [
      'Paul Giudicelli a fait de la condition matérielle de la peinture une composante centrale du sens. La surface a cessé de fonctionner comme support passif pour devenir un champ actif d’expérimentation et de construction.',
      'Par la texture, l’assemblage et l’intervention matérielle, son œuvre a étendu les possibilités du modernisme dominicain au-delà de la représentation, jusqu’à la structure physique de l’œuvre elle-même.'],
      'Il ne peint pas des formes.\nIl construit des surfaces actives.'],
    pichardo: ['La figure comme intensité', 'Dominicain, 1929–1984', [
      'Eligio Pichardo a chargé la peinture d’une force émotionnelle et psychologique. Ses figures ne sont jamais statiques ni décoratives ; elles surgissent plutôt comme des tensions suspendues entre le geste, la distorsion et la confrontation.',
      'Par l’intensité expressive, son œuvre fait de la figure humaine un lieu d’énergie et d’instabilité où la peinture devient inséparable de l’impact émotionnel.'],
      'Il ne représente pas des corps.\nIl active une présence.'],
    oviedo: ['La peinture comme conscience historique', 'Dominicain, 1924–2015', [
      'Ramón Oviedo a élevé la peinture au rang de réflexion monumentale sur l’histoire, la politique et l’humanité collective. Son œuvre articule la mémoire par des compositions puissantes, chargées de force émotionnelle et symbolique.',
      'Dans ses tableaux, l’image devient un acte de conscience historique où la souffrance, la résistance et la dignité acquièrent une permanence visuelle par l’échelle et l’intensité.'],
      'Il n’illustre pas l’histoire.\nIl l’incarne.'],
    tovar: ['L’inconscient comme système', 'Dominicain, 1942–2020', [
      'Iván Tovar a transformé le surréalisme en un langage profondément personnel et autonome. Son œuvre ne reproduit pas la logique d’un mouvement ; elle reconstruit la réalité à travers des systèmes régis par l’inconscient, le déplacement et la métamorphose.',
      'Les formes flottent, se dissolvent et se réorganisent dans des compositions où l’ordre rationnel perd sa stabilité et où l’invisible devient structurellement présent.'],
      'Il ne décrit pas la réalité.\nIl construit l’invisible.'],
    'hernandez-ortega': ['L’image comme conflit intérieur', 'Dominicain, 1926–1979', [
      'Gilberto Hernández Ortega a introduit la tension psychologique comme axe central de la peinture dominicaine. Ses figures se fragmentent, se déforment et se déstabilisent dans des compositions marquées par le conflit émotionnel et l’inquiétude existentielle.',
      'L’image ne cherche plus l’harmonie ni la résolution. La peinture devient au contraire un espace où l’instabilité intérieure prend une forme visible et une intensité symbolique.'],
      'Il ne représente pas des sujets.\nIl expose des états.'],
    bido: ['La couleur comme identité', 'Dominicain, 1936–2011', [
      'Cándido Bidó a construit un langage visuel où la couleur fonctionne non comme décoration, mais comme identité même. Par des systèmes chromatiques hautement codifiés, son œuvre a redéfini la perception de l’imaginaire caribéen dans l’art dominicain.',
      'Ses tableaux transforment la vie quotidienne en structure symbolique, faisant de la couleur un vecteur d’affirmation culturelle et de reconnaissance collective.'],
      'Il n’illustre pas le Dominicain.\nIl le code.'],
    balcacer: ['Le symbole comme activation culturelle', 'Dominicaine, née en 1930', [
      'Ada Balcácer a intégré la spiritualité, le rituel et l’identité afro-caribéenne dans un langage visuel symbolique enraciné dans la conscience culturelle. Ses figures fonctionnent non seulement comme des représentations, mais comme des signes actifs au sein d’un système de sens plus large.',
      'Par le geste, la couleur et le symbolisme, son œuvre transforme la mémoire culturelle en une présence visuelle durable.'],
      'Elle ne représente pas la culture afro-caribéenne.\nElle l’active.'],
    'pena-defillo': ['La peinture comme introspection', '', [
      'Fernando Peña Defilló a fait de la peinture un espace de réflexion et d’interrogation philosophique. Son œuvre éloigne la figure de la certitude narrative pour l’amener vers des états de contemplation, d’ambiguïté et de conscience.',
      'Dans ses compositions, la forme n’opère pas comme description, mais comme véhicule de la pensée, permettant à l’image de fonctionner comme une structure introspective.'],
      'Il ne montre pas.\nIl réfléchit.'],
    coda: 'L’art dominicain n’est pas une promesse.\nC’est une structure en consolidation.',
    intro: ['La sélection qui suit ne fonctionne pas comme un catalogue, mais comme un champ structuré de positions artistiques. Chaque artiste inclus dans ce volume a été considéré dans un cadre qui valorise non seulement la production, mais la cohérence, la direction et la capacité à contribuer à un discours culturel plus large.\nCe n’est pas une liste définie par la visibilité ou la tendance.\nC’est une construction.',
      'Une sélection façonnée par la nécessité de situer l’art contemporain dominicain dans un contexte international où convergent identité, langage et marché.',
      'Les artistes présentés ici ne font pas simplement partie d’une scène *ils représentent un moment de consolidation. Une génération dont l’œuvre opère avec suffisamment de clarté, de cohérence et de force formelle pour être considérée dans le cadre de la collection contemporaine.*',
      'Ce n’est pas une suggestion.\nC’est un point de référence.',
      'Chaque corpus fonctionne comme une déclaration individuelle, mais tous opèrent dans un champ plus vaste où le sens dépasse l’image immédiate.',
      'Ce qui émerge ici n’est pas une compilation de noms, mais un système en mouvement *un espace où des pratiques distinctes coexistent, se défient et élargissent les possibilités de l’art contemporain dominicain.*',
      'Cette sélection est aussi le fruit d’un engagement direct. Les artistes de ce volume ont été approchés non pas à distance, mais par une observation soutenue, des visites d’atelier, le dialogue et l’analyse à long terme de leurs processus et de leurs trajectoires.',
      'Même pour les artistes disparus, leur présence demeure active à travers la circulation continue, l’influence et la pertinence marchande de leur œuvre.',
      'Cette publication ne prétend pas à l’exhaustivité.', 'C’est un point de départ.',
      'Car toute structure sérieuse doit rester ouverte à la révision, à l’expansion et à la réinvention.'],
  },
};
if (typeof module !== 'undefined') module.exports = MASTERS_TR;
