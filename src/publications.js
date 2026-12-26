// Update these two numbers when Google Scholar changes. They are used on the Home and Contact pages.
export const CITATIONS = 337
export const H_INDEX = 2
export const SCHOLAR_URL = 'https://scholar.google.com/citations?user=9IXe-1YAAAAJ&hl=en'

export const DIGITAL_TWIN_REVIEW = {
  title: 'Towards next generation digital twin in robotics: Trends, scopes, challenges, and future',
  authors: 'A. Mazumder, M. F. Sahed, Z. Tasneem, P. Das, F. R. Badal, M. F. Ali, et al.',
  venue: 'Heliyon (Elsevier)',
  year: 2023,
  type: 'review',
  citations: 217,
  url: 'https://doi.org/10.1016/j.heliyon.2023.e13359',
  // Shown when a visitor opens "Details". The summary and figure descriptions are in
  // src/i18n (research.paperDetails.<id>). This paper's licence (CC BY-NC-ND) allows sharing
  // the abstract and figures with credit, but not changing or translating them.
  // Check the licence before adding an abstract or figures from another paper.
  details: {
    id: 'digitalTwin',
    authors: 'A. Mazumder, M. F. Sahed, Z. Tasneem, P. Das, F. R. Badal, M. F. Ali, M. H. Ahamed, S. H. Abhi, S. K. Sarker, S. K. Das, M. M. Hasan, M. M. Islam, M. R. Islam',
    keywords: ['Digital twin', 'Cyber-physical system', 'Robotics', 'Industry 4.0', 'Smart manufacturing', 'Human-robot interaction'],
    abstract: 'With the advent of Industry 4.0, several cutting-edge technologies such as cyber-physical systems, digital twins, IoT, robots, big data, cloud computation have emerged. However, how these technologies are interconnected or fused for collaborative and increased functionality is what elevates 4.0 to a grand scale. Among these fusions, the digital twin (DT) in robotics is relatively new but has unrivaled possibilities. In order to move forward with DT-integrated robotics research, a complete evaluation of the literature and the creation of a framework are now required. Given the importance of this research, the paper seeks to explore the trends of DT incorporated robotics in both high and low research saturated robotic domains in order to discover the gap, rising and dying trends, potential scopes, challenges, and viable solutions. Finally, considering the findings, the study proposes a framework based on a hypothesis for the future paradigm of DT incorporated robotics.',
    figures: [
      { id: 'fig4', src: '/heliyon-2023-fig4.webp', width: 1400, height: 1080, caption: 'Fig. 4. Domain-specific research saturation analysis.' },
      { id: 'fig12', src: '/heliyon-2023-fig12.webp', width: 1400, height: 1018, caption: 'Fig. 12. Proposed Metaverse-RDT architecture.' },
    ],
    credit: 'Mazumder et al., Heliyon 9 (2023) e13359. © 2023 The Author(s), published by Elsevier.',
    licence: { name: 'CC BY-NC-ND 4.0', url: 'https://creativecommons.org/licenses/by-nc-nd/4.0/' },
  },
}

export const PUBLICATIONS = [
  {
    title: 'Impedance Control by Velocity PID Controller: Compliant Interaction in Mobile Platforms',
    authors: 'M. F. Sahed, K. Morishita, I. Mizuuchi',
    venue: 'ROBOMECH 2026 (JSME)',
    year: 2026,
    type: 'conference',
  },
  {
    title: 'Proposal for a Non-invasive Ligament Elongation Measurement Method',
    authors: 'Y. Yamamoto, M. F. Sahed, K. Morishita, I. Mizuuchi',
    venue: '10th World Congress of Biomechanics',
    year: 2026,
    type: 'conference',
  },
  {
    title: 'A Proposal for a Non-invasive Ligament Elongation Measurement Method (非侵襲的な靭帯の伸張計測法の提案)',
    authors: 'Y. Yamamoto, M. F. Sahed, K. Morishita, I. Mizuuchi',
    venue: 'JSME Symposium on Sports and Human Dynamics',
    year: 2025,
    type: 'conference',
    url: 'https://doi.org/10.1299/jsmeshd.2025.b-1-4',
  },
  DIGITAL_TWIN_REVIEW,
  {
    title: 'Towards next generation Savonius wind turbine: Artificial intelligence in blade design trends and framework',
    authors: 'A. Al Noman, Z. Tasneem, M. F. Sahed, S. M. Muyeen, S. K. Das, F. Alam',
    venue: 'Renewable and Sustainable Energy Reviews (Elsevier)',
    year: 2022,
    type: 'journal',
    citations: 83,
    url: 'https://doi.org/10.1016/j.rser.2022.112531',
  },
  {
    title: 'Performance Evaluation of Navigation Schemes for Autonomous Exploration of a Secondary Explorer Rover in a Martian Lava Cave',
    authors: 'A. Mazumder, M. A. K. Niloy, M. F. Sahed, Z. A. Madhiha, F. R. Badal, J. Uddin, et al.',
    venue: 'IEEE Region 10 Symposium (TENSYMP)',
    year: 2022,
    type: 'conference',
    citations: 1,
    url: 'https://doi.org/10.1109/TENSYMP54529.2022.9864499',
  },
]
