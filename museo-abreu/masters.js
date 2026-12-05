// "Foundations" (#/maestros): the section that opens the book Top 100 Artists: ART GABANGI 2026 (ARTFORO
// Editions), one page per master, word for word from the book (pages 10–25) in its original English: the name,
// the headline, the line under it, the work shown with the book's own caption, and the text. The pictures are
// the book's own reproductions. A caption is left out where it does not name the work shown (see note).
const MASTERS = [
  { id: 'bonilla', first: 'Alejandro', last: 'Bonilla', head: 'Painting as the construction of nation', line: 'Dominican, b. 1820–1901', page: 10,
    img: 'img/maestros/bonilla.jpg', w: 810, h: 592, cap: 'Port of Santo Domingo (attributed to Alejandro Bonilla)',
    text: ['Alejandro Bonilla transformed painting into an instrument of national consciousness. His compositions emerge from a moment in which representation functioned not only as aesthetics, but as the visual construction of identity itself. Within his work, the figure ceases to exist as an isolated subject and becomes part of a collective narrative tied to the formation of the Dominican nation.',
      'His paintings are organized through clarity, hierarchy, and symbolic affirmation. Every gesture serves the necessity of defining a cultural image capable of sustaining a historical project.'],
    end: 'He does not depict a nation.\nHe formulates it.' },
  // The book's caption on this page reads "The Last Supper (attributed to Abelardo Piñeyro)", which is not the
  // work reproduced; it waits for the museum's correction.
  { id: 'rodriguez-urdaneta', first: 'Abelardo', last: 'Rodríguez Urdaneta', head: 'Art as system', line: 'Dominican, b. 1870–1933', page: 11,
    img: 'img/maestros/rodriguez-urdaneta.jpg', w: 545, h: 712, cap: '',
    text: ['Abelardo Rodríguez Urdaneta expanded the role of the artist beyond production and into the construction of an artistic field. His practice integrated sculpture, photography, pedagogy, and institutional development within a unified vision in which art functioned not as object alone, but as structure.',
      'His significance lies not only in what he created, but in the conditions he helped establish for future generations. Through education and cultural formation, he transformed artistic practice into a system capable of sustaining continuity and growth.'],
    end: 'He does not simply create images.\nHe creates conditions.' },
  { id: 'woss-y-gil', first: 'Celeste', last: 'Woss y Gil', head: 'Modernity as pedagogical act', line: 'Dominican, b. 1890–1985', page: 12,
    img: 'img/maestros/woss-y-gil.jpg', w: 628, h: 777, cap: 'My Mother, Oil on canvas. 1930–1940',
    text: ['Celeste Woss y Gil introduced modernity into Dominican art not merely as style, but as intellectual transformation. Her work and teaching established a rupture through which painting became connected to new forms of visual and conceptual thinking.',
      'Her influence extends beyond her own production. By forming artists capable of questioning inherited conventions, she contributed to the emergence of a more open and critical artistic language within the Dominican context.'],
    end: 'She does not teach how to paint.\nShe teaches how to see.' },
  { id: 'colson', first: 'Jaime', last: 'Colson', head: 'Form as discipline', line: 'Dominican, b. 1901–1975', page: 13,
    img: 'img/maestros/colson.jpg', w: 618, h: 806, cap: 'Metaphysical Figures, 1930. Oil on cardboard (31½ × 25 inches)',
    text: ['Jaime Colson introduced rigor, order, and structural consciousness into Dominican modernism. His work established a dialogue between European avant-garde traditions and the necessity of constructing a distinct visual language rooted in local identity.',
      'Within his paintings, form is never decorative. Every element responds to an internal logic that organizes the composition with discipline and precision, transforming painting into an exercise of formal coherence.'],
    end: 'He does not express.\nHe organizes.' },
  { id: 'cruz', first: 'Gaspar Mario', last: 'Cruz', head: 'La forma como memoria estructural', headLang: 'es', line: 'Dominican, b. 1925–2006', page: 14,
    img: 'img/maestros/cruz.jpg', w: 839, h: 648, cap: 'Family Group, Carved wood Date: c. 1970–1990, 15"x7"x5"',
    text: ['Gaspar Mario Cruz transformed sculpture into a structure of memory. His work does not rely on description, anecdote, or representation, but on the construction of symbolic forms capable of condensing identity into essential visual language. Through reduction, repetition, and structural clarity, he established one of the most coherent sculptural vocabularies in Dominican art.',
      'His figures do not narrate history.\nThey preserve it.',
      'The strength of his work resides in its capacity to transform matter into permanence. Every volume is stripped of excess, every gesture reduced to necessity. What remains is not the image of a culture, but the architecture through which that culture can continue to be remembered, reinterpreted, and sustained.'],
    end: 'He does not sculpt figures.\nHe builds memory.' },
  { id: 'suro', first: 'Darío', last: 'Suro', head: 'Rupture as consciousness', line: 'Dominican, b. 1917–1997', page: 15,
    img: 'img/maestros/suro.jpg', w: 810, h: 602, cap: 'Abstracción c. 1960–1975, Mixta sobre lienzo',
    text: ['Darío Suro displaced painting into a critical and experimental field. His work rejects stability and introduces tension as an essential condition of artistic language, forcing the image beyond comfort and convention.',
      'Within his paintings, representation becomes unstable, opening space for questioning, fragmentation, and conceptual displacement. Painting ceases to affirm certainty and instead becomes an active form of interrogation.'],
    end: 'He does not represent.\nHe interrogates.' },
  { id: 'ledesma', first: 'Clara', last: 'Ledesma', head: 'The image as poetic expansion', line: 'Dominican, b. 1924–1999', page: 16,
    img: 'img/maestros/ledesma.jpg', w: 810, h: 680, cap: 'Oil on canvas, c. 1970–1990',
    text: ['Clara Ledesma opened Dominican painting toward the symbolic and the poetic. Her work abandons literal representation in favor of images that operate within a space of imagination, memory, and emotional resonance.',
      'Color and form are transformed into elements of a language that does not seek to describe reality directly, but to suggest invisible dimensions beyond the visible world.'],
    end: 'She does not define.\nShe evokes.' },
  { id: 'giudicelli', first: 'Paul', last: 'Giudicelli', head: 'Material as language', line: 'Dominican, b. 1921–1965', page: 17,
    img: 'img/maestros/giudicelli.jpg', w: 642, h: 830, cap: 'Meditation on a Soldier’s Armor, 1962. 156 x 95 cm. Mixed media on canvas.',
    text: ['Paul Giudicelli transformed the material condition of painting into a central component of meaning. The surface ceased to function as passive support and became an active field of experimentation and construction.',
      'Through texture, assemblage, and material intervention, his work expanded the possibilities of Dominican modernism beyond representation and into the physical structure of the artwork itself.'],
    end: 'He does not paint forms.\nHe constructs active surfaces.' },
  { id: 'pichardo', first: 'Eligio', last: 'Pichardo', head: 'The figure as intensity', line: 'Dominican, b. 1929–1984', page: 18,
    img: 'img/maestros/pichardo.jpg', w: 810, h: 744, cap: 'Bull’s Head, 1977. Oil on canvas.',
    text: ['Eligio Pichardo charged painting with emotional and psychological force. His figures are never static or decorative; they emerge instead as tensions suspended between gesture, distortion, and confrontation.',
      'Through expressive intensity, his work transforms the human figure into a site of energy and instability where painting becomes inseparable from emotional impact.'],
    end: 'He does not represent bodies.\nHe activates presence.' },
  { id: 'oviedo', first: 'Ramón', last: 'Oviedo', head: 'Painting as historical consciousness', line: 'Dominican, b. 1924–2015', page: 19,
    img: 'img/maestros/oviedo.jpg', w: 810, h: 531, cap: 'Untitled, Mixed media Canvas',
    text: ['Ramón Oviedo elevated painting into a monumental reflection on history, politics, and collective humanity. His work articulates memory through powerful compositions charged with emotional and symbolic force.',
      'Within his paintings, the image becomes an act of historical consciousness where suffering, resistance, and dignity acquire visual permanence through scale and intensity.'],
    end: 'He does not illustrate history.\nHe embodies it.' },
  { id: 'tovar', first: 'Iván', last: 'Tovar', head: 'The unconscious as system', line: 'Dominican, b. 1942–2020', page: 20,
    img: 'img/maestros/tovar.jpg', w: 810, h: 652, cap: 'The Hermaphrodite Chair, 1971. Oil on canvas.',
    text: ['Iván Tovar transformed surrealism into a deeply personal and autonomous language. His work does not reproduce the logic of a movement; it reconstructs reality through systems governed by the unconscious, displacement, and metamorphosis.',
      'Forms float, dissolve, and reorganize themselves within compositions where rational order loses stability and the invisible becomes structurally present.'],
    end: 'He does not describe reality.\nHe constructs the invisible.' },
  // The book prints this headline cut short ("THE IMAGE AS INTERNAL CONFLI"); shown here with its last word whole.
  { id: 'hernandez-ortega', first: 'Gilberto', last: 'Hernández Ortega', head: 'The image as internal conflict', line: 'Dominican, b. 1926–1979', page: 21,
    img: 'img/maestros/hernandez-ortega.jpg', w: 810, h: 638, cap: 'Girl with Flowers, c. 1970. Oil on canvas.',
    text: ['Gilberto Hernández Ortega introduced psychological tension as a central axis of Dominican painting. His figures fragment, distort, and destabilize themselves within compositions marked by emotional conflict and existential unease.',
      'The image no longer seeks harmony or resolution. Instead, painting becomes a space where inner instability acquires visible form and symbolic intensity.'],
    end: 'He does not represent subjects.\nHe exposes states.' },
  { id: 'bido', first: 'Cándido', last: 'Bidó', head: 'Color as identity', line: 'Dominican, b. 1936–2011', page: 22,
    img: 'img/maestros/bido.jpg', w: 810, h: 619, cap: 'Still Life – 22” x 28” – oil on canvas – 1969',
    text: ['Cándido Bidó constructed a visual language in which color functions not as decoration, but as identity itself. Through highly codified chromatic systems, his work redefined the perception of Caribbean imagery within Dominican art.',
      'His paintings transform everyday life into symbolic structure, allowing color to become a vehicle for cultural affirmation and collective recognition.'],
    end: 'He does not illustrate the Dominican.\nHe encodes it.' },
  { id: 'balcacer', first: 'Ada', last: 'Balcácer', head: 'Symbol as cultural activation', line: 'Dominican, b. 1930–', page: 23,
    img: 'img/maestros/balcacer.jpg', w: 671, h: 809, cap: '25” x 30” in – Mixed media on canvas',
    text: ['Ada Balcácer integrated spirituality, ritual, and Afro-Caribbean identity into a symbolic visual language rooted in cultural consciousness. Her figures function not merely as representations, but as active signs within a broader system of meaning.',
      'Through gesture, color, and symbolism, her work transforms cultural memory into an enduring visual presence.'],
    end: 'She does not represent Afro-Caribbean culture.\nShe activates it.' },
  { id: 'pena-defillo', first: 'Fernando', last: 'Peña Defilló', head: 'Painting as introspection', line: '', page: 24,
    img: 'img/maestros/pena-defillo.jpg', w: 810, h: 502, cap: 'The Good and the Evil, 1980. Oil on canvas. 122 x 194 cm',
    text: ['Fernando Peña Defilló transformed painting into a space of reflection and philosophical inquiry. His work displaces the figure away from narrative certainty and toward states of contemplation, ambiguity, and consciousness.',
      'Within his compositions, form operates not as description, but as a vehicle for thought, allowing the image to function as an introspective structure.'],
    end: 'He does not show.\nHe reflects.' },
];
// The lines that close the section (page 24), and the book's opening of its selection (page 25). *…* is set in bold italic, as printed.
const MASTERS_CODA = 'Dominican art is not a promise.\nIt is a structure in consolidation.';
const T100_INTRO = ['The following selection does not operate as a catalogue, but as a structured field of artistic positions. Each artist included in this volume has been considered within a framework that values not only production, but coherence, direction, and the capacity to contribute to a broader cultural discourse.\nThis is not a list defined by visibility or trend.\nIt is a construction.',
  'A selection shaped by the necessity to position Dominican contemporary art within an international context where identity, language, and market converge.',
  'The artists presented here are not simply part of a scene *they represent a moment of consolidation. A generation whose work operates with sufficient clarity, consistency, and formal strength to be considered within the framework of contemporary collecting.*',
  'This is not a suggestion.\nIt is a point of reference.',
  'Each body of work functions as an individual statement, yet all operate within a larger field where meaning extends beyond the immediate image.',
  'What emerges here is not a compilation of names, but a system in motion *a space where distinct practices coexist, challenge one another, and expand the possibilities of contemporary Dominican art.*',
  'This selection is also the result of direct engagement. The artists included in this volume have been approached not from distance, but through sustained observation, studio visits, dialogue, and long-term analysis of their processes and trajectories.',
  'Even in the case of artists no longer living, their presence remains active through the continued circulation, influence, and market relevance of their work.',
  'This publication does not claim completeness.', 'It is a point of departure.',
  'Because every serious structure must remain open to revision, expansion, and reinvention.'];
if (typeof module !== 'undefined') module.exports = MASTERS;

if (typeof window !== 'undefined') {
  const mfLines = s => s.split('\n').map(esc).join('<br>');
  function pageMasters() {
    const one = m => `<article class="mf-master" id="${m.id}" lang="en" dir="ltr">
      <header class="mf-head"><h2 class="mf-name"><span class="mf-first">${esc(m.first)}</span> <span class="mf-last">${esc(m.last)}</span></h2>
        <p class="mf-headline"${m.headLang ? ` lang="${m.headLang}"` : ''}>${esc(m.head)}</p>${m.line ? `<p class="mf-line">${esc(m.line)}</p>` : ''}</header>
      <figure class="mf-fig"><img src="${m.img}" alt="${esc(m.cap || `${m.first} ${m.last}`)}" width="${m.w}" height="${m.h}" loading="lazy" decoding="async">
        ${m.cap ? `<figcaption>${esc(m.cap)}</figcaption>` : ''}</figure>
      <div class="mf-text">${m.text.map(p => `<p>${mfLines(p)}</p>`).join('')}<p class="mf-end">${mfLines(m.end)}</p></div>
      <p class="mf-page">Top 100 Artists · ${t('mfPage', { n: m.page })}</p>
    </article>`;
    return `<div class="wrap mf-page-wrap">
      <p><a href="#/biblioteca/top100" class="lot-back"><span class="arr" aria-hidden="true">←</span> ${t('t100Title')}</a></p>
      <section class="section shop-head"><p class="eyebrow">ARTFORO Editions · Top 100 Artists</p><h1 class="shop-h1" lang="en">Foundations</h1>
        <p class="shop-lead">${t('mfLead')}</p></section>
      <nav class="section mf-index" aria-label="Foundations"><ol>${MASTERS.map((m, i) => `<li><a href="#/maestros/${m.id}"><span class="au-index-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span> ${esc(m.first)} ${esc(m.last)}</a></li>`).join('')}</ol></nav>
      ${MASTERS.map(one).join('')}
      <p class="mf-coda" lang="en" dir="ltr">${mfLines(MASTERS_CODA)}</p>
      <section class="mf-intro" id="seleccion" lang="en" dir="ltr"><h2 class="mf-intro-h">Top 100 Artists<span>ART GABANGI 2026</span></h2>
        ${T100_INTRO.map(p => `<p>${mfLines(p).replace(/\*([^*]+)\*/g, '<strong><em>$1</em></strong>')}</p>`).join('')}
        <p class="mf-page">Top 100 Artists · ${t('mfPage', { n: 25 })}</p></section>
      <section class="section"><div class="btn-row">${askLink('waTop100', 't100Ask')}<a class="lot-go" href="#/subasta/artistas">${t('shT100Artists')} <span class="arr" aria-hidden="true">→</span></a></div></section>
    </div>`;
  }
  EXTRA_ROUTES.maestros = pageMasters;
  if (typeof ROUTE_SECTION !== 'undefined') ROUTE_SECTION.maestros = 'biblioteca';
  // The way in: from the book in the Library.
  const lib = libraryExtras;
  libraryExtras = () => lib().replace('<div class="btn-row">', `<p style="margin-top:1rem"><a class="lot-go" href="#/maestros">${t('mfOpen')} <span class="arr" aria-hidden="true">→</span></a></p><div class="btn-row">`);
}
