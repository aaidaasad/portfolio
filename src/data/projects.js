/*
  HOW TO ADD A PROJECT
  1. Put its images in src/assets/work/
  2. Copy one of the blocks below, change the text, and point `cover` and
     `gallery` at your files with img('file-name.webp').
  3. List every section it belongs to in `categories`, using the ids below.
  It then appears under All, in each of those sections, and gets its own page.
*/
export const img = (name) => require(`../assets/work/${name}`);

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'game-design', label: 'Game design' },
  { id: '3d-modelling', label: '3D modelling' },
  { id: 'website-design', label: 'Website design' },
  { id: 'marketing-campaigns', label: 'Marketing campaigns' },
  { id: 'illustrator-designs', label: 'Illustrator designs' },
  { id: 'graphic-design', label: 'Graphic design' },
  { id: 'photography', label: 'Photography' },
];

export const projects = [
  {
    slug: 'behindthescreen',
    title: 'Behind the Screen',
    categories: ['game-design'],
    summary: 'Narrative-driven visual novel with multiple endings, made in TyranoBuilder.',
    cover: img('behind-3.webp'),
    gallery: [
      { src: img('behind-1.webp'), alt: 'Behind the Screen title screen' },
      { src: img('behind-3.webp'), alt: 'Four frightened characters in a dark stairwell' },
      { src: img('behind-2.webp'), alt: 'Three characters talking in a hotel hallway' },
      { src: img('behind-4.webp'), alt: 'A choice between answering the phone and ignoring it' },
    ],
    video: 'pQVVsM7avzo',
    description: [
      'Behind the Screen is a narrative-driven visual novel that explores themes of agency, control, and the unseen forces shaping digital interactions. Players find themselves trapped in an unsettling environment where reality and technology blur, forcing them to make choices that directly impact the story’s direction and outcome.',
      'Through branching dialogue and interactive moments, the game challenges players to question their sense of freedom and responsibility as they navigate a tense, psychological experience.',
    ],
    facts: [['Type', 'Visual novel'], ['Built with', 'TyranoBuilder'], ['Platform', 'Windows']],
    points: [
      ['Player agency', 'Choices influence the narrative path and endings.'],
      ['Branching dialogue', 'Scenes and dialogue are managed in TyranoBuilder.'],
      ['Atmospheric storytelling', 'Pacing, dialogue, and sound build tension and immersion.'],
    ],
    link: { label: 'Download the game', href: 'https://aaidaasad.itch.io/behind-the-screen' },
  },
  {
    slug: 'scalesofgreed',
    title: 'Scales of Greed',
    categories: ['game-design'],
    summary: 'Tower defense game made in Unity with C#, focused on strategy and resource management.',
    cover: img('scales-4.webp'),
    gallery: [
      { src: img('scales-1.webp'), alt: 'Scales of Greed title screen with a fire-breathing dragon' },
      { src: img('scales-4.webp'), alt: 'Dragons attacking along the path in wave five' },
      { src: img('scales-5.webp'), alt: 'The tower upgrade panel during wave six' },
      { src: img('scales-3.webp'), alt: 'The map at the start of wave one' },
      { src: img('scales-2.webp'), alt: 'The how-to-play screen' },
    ],
    video: 'ifBMEjw1I3k',
    description: [
      'Scales of Greed is a fantasy tower defense game centered on greed, survival, and strategic decision-making. Players take on the role of a daring thief who steals a sacred Elder Dragon Egg from an ancient cave, provoking waves of enraged dragons determined to reclaim it.',
      'To survive, players must mine ores to collect gems, explore the environment for resources, and build defensive towers around the stolen egg. As dragon waves grow increasingly difficult, players must carefully manage upgrades, placement, and timing.',
    ],
    facts: [['Type', 'Tower defense'], ['Built with', 'Unity, C#'], ['Collaborators', 'Marisa Aceto, Qiuyi Zhao'], ['Platform', 'Windows']],
    points: [
      ['Tower defense', 'Build and upgrade multiple tower types to defend the Elder Dragon Egg.'],
      ['Resource management', 'Mine ores, collect gems, and spend carefully to survive escalating waves.'],
      ['Scripting in C#', 'Core mechanics, enemy behavior, and resource systems.'],
    ],
    link: { label: 'Download the game', href: 'https://aaidaasad.itch.io/scales-of-greed' },
  },
  {
    slug: 'thelastelevator',
    title: 'The Last Elevator',
    categories: ['game-design'],
    summary: 'First-person horror shooter made in Unity with C#.',
    cover: img('elevator-4.webp'),
    gallery: [
      { src: img('elevator-1.webp'), alt: 'The Last Elevator title screen' },
      { src: img('elevator-4.webp'), alt: 'Looking out of the elevator into an abandoned hospital' },
      { src: img('elevator-2.webp'), alt: 'An enemy standing in the hospital corridor' },
      { src: img('elevator-3.webp'), alt: 'Aiming down the corridor' },
      { src: img('elevator-5.webp'), alt: 'A monster in the dark waiting room' },
    ],
    video: 'DXgnvndgAGE',
    description: [
      'The Last Elevator is a first-person horror-adventure game that combines exploration, puzzle-solving, and survival mechanics. Players begin by visiting their grandfather, only to be transported a hundred years into the future via a mysterious elevator.',
      'Trapped in a decayed, haunted building, they must navigate shadowed hallways filled with restless souls and vengeful spirits. The gameplay challenges players to find hidden keys, solve environmental puzzles, and eliminate supernatural threats to escape.',
    ],
    facts: [['Type', 'First-person horror'], ['Built with', 'Unity, C#, Adobe Photoshop'], ['Collaborators', 'Marisa Aceto, Nathan Ureita, Leema Abbas'], ['Platform', 'Windows']],
    points: [
      ['Signs', 'The signs on the walls were designed in Adobe Photoshop.'],
      ['Scripting in C#', 'Gameplay and interactions are powered by C# scripting.'],
      ['Environment', '3D models and environments were sourced from Unity Asset Store packs.'],
    ],
    link: { label: 'Download the game', href: 'https://aaidaasad.itch.io/the-last-elevator' },
  },
  {
    slug: 'shadowsofjustice',
    title: 'Shadows of Justice',
    categories: ['game-design', '3d-modelling'],
    summary: 'Escape game made in Unity with C#, with every 3D model built from scratch in Autodesk Maya.',
    cover: img('shadows-4.webp'),
    gallery: [
      { src: img('shadows-4.webp'), alt: 'A lit corridor in the abandoned police station' },
      { src: img('shadows-5.webp'), alt: 'Rusted holding cells' },
      { src: img('shadows-2.webp'), alt: 'The station’s front office' },
      { src: img('shadows-3.webp'), alt: 'An overturned chair in an abandoned office' },
      { src: img('shadows-1.webp'), alt: 'A glowing handwritten clue' },
    ],
    video: 'nitjxdWm9uQ',
    description: [
      'Shadows of Justice is an atmospheric, narrative-driven game where you play as a lost soul trapped in an abandoned, haunted police station. The environment is dark and eerie, with papers scattered across the decaying halls.',
      'Some papers glow as you approach, revealing crucial clues that guide you on your journey to escape. Follow the glowing trail, find hidden keys, and unlock doors to freedom. The shadows hold whispered secrets, but only the most observant players will survive.',
    ],
    facts: [['Type', 'Puzzle, escape'], ['Built with', 'Unity, C#, Autodesk Maya, Adobe Photoshop'], ['Platform', 'Windows']],
    points: [
      ['Modelled in Autodesk Maya', 'All in-game 3D models were designed from scratch.'],
      ['Scripting in C#', 'Gameplay and interactions are powered by C# scripting.'],
      ['Clue design', 'Clues were handwritten and designed in Adobe Photoshop.'],
    ],
    link: { label: 'Download the game', href: 'https://aaidaasad.itch.io/shadows-of-justice' },
  },
  {
    slug: 'echoesoftheforest',
    title: 'Echoes of the Forest',
    categories: ['game-design'],
    summary: 'Exploration and survival game made in Unity with C#, ending in a first-person tunnel level.',
    cover: img('echoes-3.webp'),
    gallery: [
      { src: img('echoes-3.webp'), alt: 'Torchlit mountains behind a broken fence' },
      { src: img('echoes-2.webp'), alt: 'A clue pinned above a graveyard' },
      { src: img('echoes-1.webp'), alt: 'A handwritten clue on a forest boulder' },
      { src: img('echoes-4.webp'), alt: 'A creature at the end of a torchlit tunnel' },
      { src: img('echoes-5.webp'), alt: 'A two-headed monster in the tunnel' },
    ],
    video: 'rBDgvN464cA',
    description: [
      'Echoes of the Forest is a suspenseful exploration-survival game set in a haunted forest and a monster-infested underground tunnel. Your journey begins in a foggy, eerie forest where scattered clues lie hidden in plain sight, waiting to be found. A timed challenge pushes you to locate a weapon before it’s too late.',
      'In the second level, you descend into a dark tunnel system, where terrifying creatures roam and survival depends on your health. Every choice matters. Can you make it out alive?',
    ],
    facts: [['Type', 'Survival, first-person shooter'], ['Built with', 'Unity, C#, Adobe Photoshop'], ['Platform', 'Windows']],
    points: [
      ['Clue design', 'Clues were handwritten and designed in Adobe Photoshop.'],
      ['Scripting in C#', 'Gameplay and interactions are powered by C# scripting.'],
      ['Environment', '3D models and environments were sourced from Unity Asset Store packs.'],
    ],
    link: { label: 'Download the game', href: 'https://aaidaasad.itch.io/echoes-of-the-forest' },
  },
  {
    slug: 'sultanique',
    title: 'Sultanique',
    categories: ['graphic-design', 'illustrator-designs'],
    summary: 'Logo and brand guidelines for a makeup brand, made in Adobe Illustrator and InDesign.',
    cover: img('sultanique-4.webp'),
    gallery: [
      { src: img('sultanique-logo.webp'), alt: 'The Sultanique logo, a black rose on mauve', fit: 'contain' },
      { src: img('sultanique-4.webp'), alt: 'The logo on a highlighter palette' },
      { src: img('sultanique-2.webp'), alt: 'The logo on a powder compact' },
      { src: img('sultanique-1.webp'), alt: 'The logo on a tube and its box' },
      { src: img('sultanique-3.webp'), alt: 'The logo on foundation bottles', fit: 'contain' },
      { src: img('sultanique-guide-07.webp'), alt: 'Brand guidelines: primary, secondary and submark logos', fit: 'contain' },
      { src: img('sultanique-guide-08.webp'), alt: 'Brand guidelines: color variations', fit: 'contain' },
      { src: img('sultanique-guide-15.webp'), alt: 'Brand guidelines: color palette', fit: 'contain' },
    ],
    description: [
      'This logo embodies the client’s personal connection to the design. The rose illustration is related to the client’s name, which means “rose,” symbolizing beauty, elegance, and individuality. The soft mauve background enhances the refined aesthetic, while the black floral illustration adds contrast and an artistic flair. The white typography provides a clean and sophisticated contrast.',
      'The brand guidelines document was created to ensure consistency in the use of the logo and other brand elements. The mockups display the logo across different product applications.',
    ],
    facts: [['Type', 'Logo and brand guidelines'], ['Logo made in', 'Adobe Illustrator'], ['Guidelines made in', 'Adobe InDesign']],
    link: { label: 'View the brand guidelines', href: 'https://drive.google.com/file/d/1kniFGZOBv28HkmWa6GruUKLAbFeziE20/view?usp=sharing' },
  },
  {
    slug: 'eternalroses',
    title: 'Eternal Roses',
    categories: ['illustrator-designs'],
    summary: 'Vector illustration about love and memory, made in Adobe Illustrator.',
    cover: img('roses.webp'),
    gallery: [{ src: img('roses.webp'), alt: 'Eternal Roses, a deep red rose on a near-black background', fit: 'contain' }],
    description: [
      'Eternal Roses is a vibrant vector-based self-portrait that explores themes of love, affection, and cherished memories. Inspired by the symbolic red rose, the piece reflects the artist’s deep emotional connection and admiration for love. The artwork uses rich textures and colors to evoke warmth and beauty, capturing the timeless nature of romantic gestures.',
      'A personal tribute to the frequent expressions of love from the artist’s boyfriend, it celebrates the delicate and enduring nature of love.',
    ],
    facts: [['Created', 'January 19, 2025'], ['Medium', 'Vector illustration'], ['Software', 'Adobe Illustrator'], ['Style', 'Expressive, romantic'], ['Theme', 'Love, affection, memory']],
  },
  {
    slug: 'thelionwithin',
    title: 'The Lion Within',
    categories: ['illustrator-designs'],
    summary: 'Vector self-portrait about identity and strength, made in Adobe Illustrator.',
    cover: img('lion.webp'),
    gallery: [{ src: img('lion.webp'), alt: 'The Lion Within, a white lion with yellow eyes', fit: 'contain' }],
    description: [
      'The Lion Within is a powerful vector-based self-portrait that explores themes of identity, strength, and inner resilience. Inspired by the Arabic meaning of the last name “Asad”, which translates to “lion”, this piece transforms personal symbolism into visual expression.',
      'The lion, stylized with sharp lines and bold contrast, represents the artist’s inner spirit: courageous, fierce, and grounded in cultural pride. Through the use of striking color palettes and layered composition, the work captures a moment of self-empowerment and reflection.',
    ],
    facts: [['Created', 'January 14, 2025'], ['Medium', 'Vector illustration'], ['Software', 'Adobe Illustrator'], ['Style', 'Graphic, symbolic'], ['Theme', 'Identity, strength, cultural heritage']],
  },
  {
    slug: 'aizine',
    title: 'ChatGPT & AI Zine',
    categories: ['graphic-design'],
    summary: 'Educational zine about AI for a teenage audience, made in Canva.',
    cover: img('aizine.webp'),
    gallery: [{ src: img('aizine.webp'), alt: 'Cover of the zine: ChatGPT and AI, a zine on language, learning, and limits', fit: 'contain' }],
    description: [
      'ChatGPT & AI Zine is a collaborative group project that explores the impact, possibilities, and ethical considerations of artificial intelligence, with a focus on ChatGPT. Designed as an educational and visually engaging zine for a teenage audience, the publication aims to demystify how AI works and promote responsible use.',
      'Our team worked together to research, design, and present complex AI concepts in a creative and accessible format. The zine includes interactive elements, original illustrations, and written content covering effective AI prompting, critical thinking when using generative tools, and the future of human-AI collaboration.',
      'The goal of this zine is to empower young readers with the knowledge and awareness they need to navigate the evolving digital world with confidence and responsibility.',
    ],
    facts: [['Created', 'April 3, 2025'], ['Medium', 'Print zine, digital and physical'], ['Software', 'Canva'], ['Collaborators', 'Talia Tomas, Nafisa Oichi'], ['Audience', 'Teenagers, high school students']],
    link: { label: 'View the zine', href: 'https://drive.google.com/file/d/1-0CqZysIcX5-z5tLSyFxf12yWY3P43pP/view?usp=sharing' },
  },
];

export const bySlug = (slug) => projects.find((p) => p.slug === slug);
export const inCategory = (id) => (id === 'all' ? projects : projects.filter((p) => p.categories.includes(id)));
export const labelsFor = (p) => p.categories.map((id) => categories.find((c) => c.id === id).label).join(', ');

// Slides in the opening carousel. `art` slides sit on their own background color.
export const heroSlides = [
  { slug: 'eternalroses', src: img('roses.webp'), art: '#231f20' },
  { slug: 'thelastelevator', src: img('elevator-4.webp') },
  { slug: 'sultanique', src: img('sultanique-4.webp') },
  { slug: 'shadowsofjustice', src: img('shadows-4.webp') },
  { slug: 'thelionwithin', src: img('lion.webp'), art: '#353535' },
  { slug: 'echoesoftheforest', src: img('echoes-3.webp') },
  { slug: 'scalesofgreed', src: img('scales-4.webp') },
];

// Panels in the curved carousel, in order.
export const ringPanels = [
  ['scalesofgreed', 'scales-1.webp'], ['sultanique', 'sultanique-2.webp'], ['shadowsofjustice', 'shadows-5.webp'],
  ['behindthescreen', 'behind-3.webp'], ['echoesoftheforest', 'echoes-2.webp'], ['sultanique', 'sultanique-guide-07.webp'],
  ['thelastelevator', 'elevator-1.webp'], ['scalesofgreed', 'scales-3.webp'], ['sultanique', 'sultanique-1.webp'],
  ['behindthescreen', 'behind-1.webp'], ['shadowsofjustice', 'shadows-4.webp'], ['echoesoftheforest', 'echoes-3.webp'],
].map(([slug, file]) => ({ slug, src: img(file) }));
