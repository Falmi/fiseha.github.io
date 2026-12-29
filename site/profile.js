// Replace empty values with verified information cleared for public release.
// Relative asset paths are resolved from site/index.html.
window.academicProfile = {
  name: 'Fiseha Berhanu Tesema',
  title: 'Assistant Professor in Computer Science',
  institution: 'University of Nottingham Ningbo China',
  biography: [
    'I develop efficient machine learning and computer vision methods for medical imaging and interdisciplinary research. My work spans image segmentation, audiovisual perception, and interpretable models for science and engineering.',
  ],
  portrait: { src: './assets/profile-photo.jpg', alt: 'Portrait of Dr Fiseha Berhanu Tesema', credit: '' },
  research: [
    {
      title: 'Medical Image Analysis', status: 'Established',
      description: 'Efficient segmentation of high-resolution medical images, colonoscopy frames and ultrasound scans, with complementary work on parametric PET imaging.',
      url: '#pub-tesema2026lgps', evidenceLabel: 'LGPS · Biomedical Signal Processing and Control',
    },
    {
      title: 'Efficient and Robust Computer Vision', status: 'Established',
      description: 'Lightweight segmentation, multi-scale pedestrian detection and robust bounding-box regression.',
      url: '#pub-gobena2026litecrack', evidenceLabel: 'LiteCrackSeg · PLOS One',
    },
    {
      title: 'Multimodal Artificial Intelligence', status: 'Established',
      description: 'Audiovisual fusion for active-speaker and addressee detection. Vision–language alignment for medical imaging is a newer direction.',
      url: '#pub-tesema2023audiovisual', evidenceLabel: 'Audiovisual fusion · IEEE Access',
    },
    {
      title: 'Explainable and Trustworthy AI', status: 'Established',
      description: 'Interpretable spatial models for photovoltaic siting. Uncertainty-aware segmentation and evaluation across settings are newer interests.',
      url: '#pub-shen2026pvaustralia', evidenceLabel: 'Photovoltaic siting · Renewable Energy',
    },
    {
      title: 'Machine Learning for Science and Engineering', status: 'Established',
      description: 'Interdisciplinary research on materials, environmental exposure, energy planning and machine learning for scientific data.',
      url: '#pub-solomon2025carbon', evidenceLabel: 'Carbon-dot corrosion study · Carbon',
    },
    {
      title: 'Intelligent and Autonomous Systems', status: 'Emerging',
      description: 'A developing research direction connecting perception, control and decision-making. Published collaborations include multi-agent task allocation and motor-drive control.',
      url: '#pub-betalo2025multiagent', evidenceLabel: 'Multi-agent task allocation · IEEE Internet of Things Journal',
    },
  ],
  projects: [
    { title: 'Efficient medical segmentation', description: 'LGPS segments polyps in colonoscopy images. HER-Seg and De-LightSAM address efficiency and generalisation across high-resolution and heterogeneous scans.', url: '#pub-xu2027her' },
    { title: 'Audiovisual perception', description: 'Fusion of visual and auditory cues to identify speakers and addressees in multi-person and human–robot settings.', url: '#pub-tesema2023audiovisual' },
    { title: 'Interpretable solar siting', description: 'Studies of the factors that shape photovoltaic suitability and where installations are built in Australian and Chinese cities.', url: '#pub-shen2026deployment' },
    { title: 'Optical mapping of glacial moraines', description: 'MCD-Net is a lightweight segmentation baseline for moraine mapping from optical imagery, described in a public preprint.', url: '#pub-cao2026mcdnet' },
  ],
  teaching: [
    { title: 'Teaching stereo vision through active learning', description: 'A published case study on using multimedia resources and active learning in a multicultural computer science classroom.', url: '#pub-tesema2025stereo' },
    { title: 'Reflective teaching practice', description: 'A co-authored chapter on using reflection to connect professional development with classroom practice.', url: '#pub-tesema2025reflective' },
  ],
  news: [
    { date: '2026-11', dateLabel: 'November 2026', title: 'HER-Seg published online in Medical Image Analysis', url: '#pub-xu2027her' },
    { date: '2026-06', dateLabel: 'June 2026', title: 'LGPS appears in Biomedical Signal Processing and Control', url: '#pub-tesema2026lgps' },
    { date: '2026-04', dateLabel: 'April 2026', title: 'LiteCrackSeg published in PLOS One', url: '#pub-gobena2026litecrack' },
  ],
  service: [
    { title: 'CISAT 2024', description: 'Listed in the conference programme’s featured speakers for the 7th International Conference on Computer Information Science and Application Technology.', url: 'https://www.ais.cn/attendees/index/bnn7nn' },
  ],
  cv: '', // For example './assets/academic-cv.pdf'. Use a public copy.
  links: [
    { label: 'University research profile', url: 'https://www.nottingham.edu.cn/en/research-centres/airi/cases.aspx' },
    { label: 'ORCID', url: 'https://orcid.org/0000-0002-7472-4007' },
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=XoL3ZMAAAAAJ&hl=en' },
    { label: 'University email', url: 'mailto:Fiseha-Berhanu.Tesema@nottingham.edu.cn' },
  ],
};
