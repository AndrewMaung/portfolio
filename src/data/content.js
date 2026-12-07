/*
 * Single source of truth for every factual claim on the site.
 *
 * Sources used to populate this file:
 *   - The previous version of this repository (contact links, publication record, roles)
 *   - public/cv/Ah_Maung_Oo_CV.pdf (B.Tech dates, patent)
 *   - The Hugging Face dataset card for BHSD
 *   - datarrx.org and github.com/DatarrX
 *   - The 2026 redesign brief
 *
 * Anything marked `confirm: true` is plausible but still needs the owner's sign-off.
 * Do not add metrics, dates or authors here unless they are verified.
 */

export const person = {
  name: 'Ah Maung Oo',
  alias: 'Andrew Maung',
  // Burmese spelling supplied by the owner (U+1021 1019 1031 102C 1004 103A 1026 1038)
  nameMy: 'အမောင်ဦး',
  role: 'AI/ML Researcher · Data Science Postgraduate',
  place: 'Marwadi University · Rajkot, India',
  headline: ['Building intelligence.', 'Advancing language.'],
  summary:
    'AI/ML researcher and Data Science postgraduate exploring machine learning, computer vision and language technologies, with a particular interest in making underrepresented languages more accessible to AI.',
}

export const links = {
  email: 'ahmaungoo24@gmail.com',
  github: 'https://github.com/AndrewMaung',
  linkedin: 'https://www.linkedin.com/in/ah-maung-oo-890bb826a',
  huggingface: 'https://huggingface.co/DatarrX',
  datarrx: 'https://datarrx.org/',
  datarrxGithub: 'https://github.com/DatarrX',
  bhsd: 'https://huggingface.co/datasets/DatarrX/Burmese-Handwritten-Sentence-Dataset',
  cv: '/cv/Ah_Maung_Oo_CV.pdf',
}

/* Navigation. `my` labels are standard Burmese words for each section. */
export const sections = [
  { id: 'profile', en: 'Profile', my: 'ကိုယ်ရေးအကျဉ်း' },
  { id: 'archive', en: 'Archive', my: 'သုတေသန' },
  { id: 'script-lab', en: 'Script Lab', my: 'စာ' },
  { id: 'publications', en: 'Publications', my: 'ထုတ်ဝေမှု' },
  { id: 'practice', en: 'Practice', my: 'အတွေ့အကြုံ' },
  { id: 'toolkit', en: 'Toolkit', my: 'ကျွမ်းကျင်မှု' },
  { id: 'contact', en: 'Contact', my: 'ဆက်သွယ်ရန်' },
]

export const profile = {
  bio: [
    'I am an AI/ML researcher and Data Science postgraduate at Marwadi University, where I also work as a Teaching Assistant — running lab vivas (including Design and Analysis of Algorithms), invigilating examinations and marking practical work. Before that I trained in Information Technology.',
    'My work spans the machine-learning pipeline: interpretable ensemble models for decision support on tabular data, choosing which data is worth training on when the labelling budget is fixed, and detecting the classes a model has never seen.',
    'In computer vision I build recognisers for handwriting and documents, and I have used detection and tracking in robotics — a YOLOv5 detector integrated with ROS2, and an InMoov robotic hand driven by MediaPipe hand and pose tracking.',
    'Burmese is the longest thread through it all. Through DatarrX, an open-source initiative I co-founded, I help publish Burmese datasets and tooling so that Myanmar script is a first-class input for machine learning.',
  ],
  interests: [
    'Machine Learning',
    'Deep Learning',
    'Data Science',
    'Computer Vision',
    'Natural Language Processing',
    'Ensemble & explainable models',
    'Data-efficient learning',
    'Out-of-distribution detection',
    'Handwriting & document recognition',
    'Low-resource language technology',
    'Efficient neural networks',
    'Dataset construction & benchmarking',
  ],
}

/* ---------------- Wider practice: ML & data science beyond Burmese ----------------
   Statuses are exactly as stated by the author; anything marked confirm is
   flagged for him. */
export const wider = [
  {
    id: 'ensembles',
    kind: 'Data science',
    icon: 'mark_journal',
    title: 'Interpretable ensembles for decision support',
    status: 'Two journal articles, published',
    body: 'Stacked and ensemble models for tabular prediction, built to be explained as well as accurate: student dropout prediction with feature augmentation, and multi-commodity price forecasting for agricultural markets.',
    tech: ['Ensemble learning', 'Stacking', 'Feature engineering', 'Explainability', 'Forecasting'],
    ref: '#publications',
    refLabel: 'See both papers',
  },
  {
    id: 'codi',
    kind: 'Machine learning',
    icon: 'mark_research',
    title: 'Budget-constrained data selection',
    status: 'Manuscript (CoDi)',
    // confirm: current status of the manuscript (in preparation / submitted)
    body: 'Which examples are worth labelling and training on when the budget is fixed? A data-selection method developed with Kunjesh Patadiya, supervised by Dr. Vishant Shah.',
    tech: ['Data selection', 'Data-efficient learning', 'Experimental design'],
  },
  {
    id: 'unknown',
    kind: 'Research proposal',
    icon: 'mark_research',
    title: 'When the Unknown Keeps Arriving',
    status: 'Proposal',
    body: 'Continual novel-class detection: recognising inputs from classes a model has never seen, while new ones keep arriving. Proposes a benchmark protocol (CCE) and a buffer-based recalibration strategy (CNB).',
    tech: ['Out-of-distribution detection', 'Continual learning', 'Benchmark design'],
  },
  {
    id: 'perception',
    kind: 'Computer vision · robotics',
    icon: 'mark_conference',
    title: 'Detection and tracking for robotics',
    status: 'Projects',
    body: 'A YOLOv5 traffic-cone detector integrated with ROS2, built during an internship at Marwadi University; and an InMoov robotic hand and arm driven by MediaPipe hand and pose tracking, with Python–Arduino serial control of PCA9685-driven servos.',
    tech: ['YOLOv5', 'ROS2', 'MediaPipe', 'Arduino', 'Python'],
  },
]

export const bhsd = {
  code: 'BHSD',
  id: 'bhsd',
  kind: 'Dataset',
  title: 'Burmese Handwritten Sentence Dataset',
  status: 'Dataset released · Hugging Face · CC BY 4.0',
  year: '2026',
  problem:
    'Burmese handwriting recognition has mostly been studied on isolated digits and characters. Real documents are written as connected sentences, where stacked consonants, medials and diacritics interact across a line — and openly licensed sentence-level benchmarks for measuring that were scarce.',
  motivation:
    'Sentence-level OCR is the step between recognizing symbols and reading documents. A benchmark that controls for who wrote each line makes it possible to test whether a model generalizes to new handwriting, not just new images.',
  approach: [
    '54 volunteer writers each copied a fixed set of 50 prompts: 30 natural sentences, 10 rare-content items (uncommon names, places, numbers, codes, mixed script) and 10 constructed Burmese-like nonce words.',
    'A supplementary round of 15 natural sentences targeted under-represented characters and grapheme combinations, written by 10 of the same writers.',
    'Evaluation follows a writer-disjoint protocol, so no writer appears in more than one split.',
  ],
  stats: [
    { value: '2,850', label: 'sentence-level images' },
    { value: '54', label: 'unique writers' },
    { value: '65', label: 'unique prompts' },
    { value: '38 / 6 / 10', label: 'train / val / test writers' },
  ],
  split: { train: 38, val: 6, test: 10 },
  prompts: { NAT: 30, RARE: 10, NONCE: 10, SUP: 15 },
  tech: ['Python', 'Hugging Face Datasets', 'Image-to-Text', 'PNG / imagefolder'],
  links: [{ label: 'Dataset on Hugging Face', href: 'https://huggingface.co/datasets/DatarrX/Burmese-Handwritten-Sentence-Dataset' }],
  /*
   * Real handwriting samples are hot-linked from the public dataset (CC BY 4.0).
   * If any path fails to load, the figure hides itself.
   */
  samples: [
    { writer: 'Writer01', file: 'NAT_01.png', category: 'NAT' },
    { writer: 'Writer12', file: 'RARE_03.png', category: 'RARE' },
    { writer: 'Writer27', file: 'NONCE_10.png', category: 'NONCE' },
  ],
  sampleBase:
    'https://huggingface.co/datasets/DatarrX/Burmese-Handwritten-Sentence-Dataset/resolve/main/Burmese_Handwritten_Sentence_Dataset/',
}

export const myannet = {
  code: 'MyanNet',
  id: 'myannet',
  kind: 'Model',
  title: 'Lightweight Convolutional Neural Network with Depthwise Separable Convolutions for Burmese Handwritten Digit Recognition',
  status: 'Accepted · TEMSCON-ASPAC 2026',
  problem:
    'Accurate digit recognizers are usually far larger than the task needs. For forms, receipts and records in Myanmar, recognition has to run on modest phones and embedded devices, often offline.',
  motivation:
    'Burmese digits are built from loops and curves — several pairs differ only by a small stroke — so a compact model has to spend its few parameters on exactly the right features.',
  approach: [
    'A purpose-built CNN that replaces standard convolutions with depthwise separable ones, splitting spatial filtering from channel mixing.',
    'INT8 quantization and export to TensorFlow Lite for on-device inference.',
  ],
  stats: [
    { value: '99.12%', label: 'accuracy' },
    { value: '3,274', label: 'parameters' },
    { value: '13.62 KB', label: 'INT8 TFLite model' },
  ],
  tech: ['TensorFlow', 'TensorFlow Lite', 'INT8 quantization', 'Depthwise separable convolution'],
  // verified on github.com/AndrewMaung (pinned repositories), Dec 2026
  links: [
    { label: 'Code on GitHub', href: 'https://github.com/AndrewMaung/MyanNet' },
    { label: 'Web app (camera + drawing pad)', href: 'https://github.com/AndrewMaung/MyanNet_WebApp' },
  ],
  linkNote: 'Paper accepted for TEMSCON-ASPAC 2026, not yet published.',
}

export const bcdd = {
  code: 'BCDD',
  id: 'bcdd',
  kind: 'Research',
  title: 'Burmese Character Dataset research',
  status: 'Ongoing research',
  problem:
    'Many Burmese consonants are separated by a single loop, tail or opening. Reported accuracies on character datasets are high, but it is rarely clear how well they hold up across folds and unseen data.',
  motivation:
    'Before a character model is useful for OCR, its generalization has to be measured honestly — with cross-validation, per-class analysis and error study rather than one headline score.',
  approach: [
    'Comparison of transfer learning with MobileNetV2 against a custom CNN.',
    'k-fold cross-validation and per-class error analysis.',
    'Generalisation analysis and dataset benchmarking.',
  ],
  classes: { value: '54', label: 'character classes', confirm: true },
  tech: ['TensorFlow', 'MobileNetV2', 'Custom CNN', 'Cross-validation'],
  links: [],
  linkNote: 'Work in progress. No public release yet.',
}

export const datarrx = {
  code: 'DatarrX',
  id: 'datarrx',
  kind: 'Infrastructure',
  title: 'Open-source infrastructure for Burmese language technology',
  status: 'Co-founder · 2025 — present',
  tagline: 'Teaching AI to understand Myanmar, natively.',
  problem:
    'Burmese is spoken by tens of millions of people, yet open, well-documented datasets and tools for it are scarce and scattered.',
  motivation:
    'Language technology needs shared infrastructure: corpora, OCR data, Unicode-correct text processing and reproducible scripts that anyone can build on.',
  approach: [
    'Curating and publishing Burmese datasets on Hugging Face under CC BY 4.0.',
    'Open scripts for scraping, cleaning and formatting text data, released under Apache 2.0.',
    'Projects including MyanmarXiv, an index of Myanmar-language research papers, and Dhalay (ဓလေ့), a structured record of Myanmar cultural heritage.',
  ],
  nodes: [
    { id: 'hub', label: 'DatarrX', kind: 'hub' },
    { id: 'bhsd', label: 'BHSD', kind: 'dataset' },
    { id: 'pyu', label: 'Pyu consonants', kind: 'dataset' },
    { id: 'xiv', label: 'MyanmarXiv', kind: 'project' },
    { id: 'dhalay', label: 'Dhalay', kind: 'project' },
    { id: 'scraper', label: 'Text scrapers', kind: 'tool' },
    { id: 'hf', label: 'Hugging Face', kind: 'channel' },
    { id: 'gh', label: 'GitHub', kind: 'channel' },
  ],
  tech: ['Python', 'Hugging Face', 'Myanmar Unicode', 'JavaScript', 'Open data licensing'],
  links: [
    { label: 'datarrx.org', href: 'https://datarrx.org/' },
    { label: 'GitHub', href: 'https://github.com/DatarrX' },
    { label: 'Hugging Face', href: 'https://huggingface.co/DatarrX' },
  ],
}

/* ---------------- Publications ---------------- */

export const publications = [
  {
    status: 'Published',
    year: 'Online',
    kind: 'Journal article',
    title:
      'Explainable and Scalable Ensemble Decision-Support Framework for Multi-Commodity Price Forecasting in Agricultural Markets',
    project: '#ensembles',
    authors: ['Rituraj Jain', 'Nay Oo Lwin', 'Rabnaz Dal', 'Ah Maung Oo'],
    venue: 'Journal of Decisions and Operations Research',
    note: 'Published online · Manuscript DMOR-2511-2038 (R2)',
    href: 'https://www.journal-dmor.ir/article_243447_en.html',
    hrefLabel: 'Read paper',
    // Year of the issue not stated in the source material — confirm before adding.
  },
  {
    status: 'Published',
    year: '2026',
    kind: 'Journal article',
    title: 'An interpretable feature-augmented stacked ensemble framework for student dropout prediction',
    project: '#ensembles',
    authors: [],
    authorsText: 'Jain, Lwin, Oo et al.',
    venue: 'Discover Computing',
    note: 'Vol. 29, article 687',
    // confirm: full author list and DOI link
  },
  {
    status: 'Accepted',
    year: '2026',
    kind: 'Conference paper',
    title:
      'Lightweight Convolutional Neural Network with Depthwise Separable Convolutions for Burmese Handwritten Digit Recognition',
    authors: [],
    venue: 'TEMSCON-ASPAC 2026',
    note: 'MyanNet',
    project: '#myannet',
    href: 'https://github.com/AndrewMaung/MyanNet',
    hrefLabel: 'Code',
  },
  {
    status: 'Accepted',
    year: '2026',
    kind: 'Patent',
    title: 'Wearable Safety Device for Travel & Wellness',
    authors: [],
    venue: 'Indian Patent Journal',
    // listed 09/01/2026 (Indian dd/mm convention)
    note: 'Listed 9 January 2026',
  },
  {
    status: 'Dataset released',
    year: '2026',
    kind: 'Dataset & paper',
    title: 'BHSD: Burmese Handwritten Sentence Dataset and writer-disjoint benchmark',
    project: '#bhsd',
    authors: [],
    venue: 'Dataset released on Hugging Face (CC BY 4.0)',
    note: 'Manuscript in progress',
    href: 'https://huggingface.co/datasets/DatarrX/Burmese-Handwritten-Sentence-Dataset',
    hrefLabel: 'Dataset',
  },
  {
    status: 'Ongoing',
    year: '—',
    kind: 'Research',
    title: 'Budget-constrained data selection (CoDi)',
    project: '#codi',
    authors: ['Ah Maung Oo', 'Kunjesh Patadiya', 'Vishant Shah'],
    venue: 'Manuscript',
    note: 'Working title — confirm title and status',
  },
  {
    status: 'Ongoing',
    year: '—',
    kind: 'Research',
    title: 'When the Full Stop Disappears',
    authors: ['Khant Sint Heinn', 'Ah Maung Oo'],
    venue: 'In preparation',
    note: 'The missing Burmese full stop (။) and its effect on machine translation and LLMs',
  },
  {
    status: 'Ongoing',
    year: '—',
    kind: 'Research',
    title: 'BCDD: Burmese character recognition — generalization and benchmarking',
    project: '#bcdd',
    authors: [],
    venue: 'Research in progress',
    note: 'MobileNetV2 and custom CNN experiments',
  },
]

/* ---------------- Practice: experience + education ---------------- */

export const experience = [
  {
    role: 'Co-Founder',
    org: 'DatarrX',
    period: '2025 — present',
    body: 'Co-founded an open-source foundation for Burmese language technology. Dataset design and release, language infrastructure and research direction.',
  },
  {
    role: 'Teaching Assistant',
    org: 'Marwadi University',
    period: 'Apr 2026 — present',
    body: 'Department of AI, ML & Data Science. Conducting lab vivas (including Design and Analysis of Algorithms), invigilating examinations and marking practical work.',
  },
  {
    role: 'English Tutor',
    org: 'Myanmar',
    period: '2021 — 2022',
    body: 'Taught English as a tutor.',
  },
]

export const education = [
  {
    degree: 'M.Tech, Data Science',
    org: 'Marwadi University',
    period: '2026 — 2028 (expected)',
  },
  {
    degree: 'B.Tech, Information Technology',
    org: 'Marwadi University',
    period: '2022 — 2026',
    note: 'CGPA 7.88 / 10 · First Class with Distinction',
  },
]

/* ---------------- Toolkit ---------------- */

export const skills = [
  { group: 'Programming', my: 'ပရိုဂရမ်', items: ['Python', 'JavaScript', 'C', 'C++', 'Java'] },
  {
    group: 'AI & Machine Learning',
    my: 'ဉာဏ်ရည်တု',
    items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Natural Language Processing', 'TensorFlow', 'Model Evaluation'],
  },
  {
    group: 'Methods',
    my: 'နည်းလမ်း',
    items: ['Ensemble learning', 'Explainable models', 'Object detection', 'Pose tracking', 'Out-of-distribution detection', 'Data selection'],
  },
  {
    group: 'Data Science',
    my: 'အချက်အလက်',
    items: ['Data Analysis', 'Statistical Analysis', 'Data Visualization', 'Experimental Design', 'Forecasting'],
  },
  {
    group: 'Tools',
    my: 'ကိရိယာ',
    items: ['Git', 'GitHub', 'Hugging Face', 'Jupyter Notebook', 'Google Colab', 'Kaggle', 'LaTeX', 'MediaPipe', 'YOLOv5', 'ROS2', 'Arduino'],
  },
]
