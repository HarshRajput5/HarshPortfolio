const screenshotModules = import.meta.glob(
  '../screenshots/drive-download-20261224T154433Z-1-001/{cipher,iot,scan2card,styles}/*.jpg',
  { eager: true, import: 'default', query: '?url' },
);

const screenshotGroups = Object.entries(screenshotModules).reduce((groups, [path, src]) => {
  const parts = path.split('/');
  const folder = parts[parts.length - 2];
  const fileName = parts[parts.length - 1];

  groups[folder] ??= [];
  groups[folder].push({ fileName, src });
  return groups;
}, {});

Object.values(screenshotGroups).forEach((screenshots) => {
  screenshots.sort((first, second) => first.fileName.localeCompare(second.fileName));
});

function getProjectAssets(folder, coverFileName) {
  const screenshots = screenshotGroups[folder];
  const cover = screenshots?.find(({ fileName }) => fileName === coverFileName);

  if (!cover) {
    throw new Error(`Missing cover screenshot "${coverFileName}" for project "${folder}".`);
  }

  return { coverImage: cover.src, screenshots };
}

const cipherAssets = getProjectAssets('cipher', 'Screenshot_20250714_221043.jpg');
const iotAssets = getProjectAssets('iot', 'Screenshot_20250715_112558.jpg');
const quickLeadsAssets = getProjectAssets('scan2card', 'Screenshot_20250715_114910.jpg');
const stylishAssets = getProjectAssets('styles', 'Screenshot_20250714_194510.jpg');

export const projects = [
  {
    id: 'cipher',
    title: 'Cipher',
    description: 'Gaming app with AdMob-based earnings.',
    tags: ['Mobile App', 'UI/UX Design', 'Firebase', 'AdMob'],
    ...cipherAssets,
  },
  {
    id: 'iot',
    title: 'IoT Live Location',
    description: 'IoT application with live location integrated with Google Maps.',
    tags: ['Mobile App', 'MQTT Protocol', 'Hive'],
    ...iotAssets,
  },
  {
    id: 'quick-leads',
    title: 'Quick Leads',
    description: 'QR code scanner mobile application.',
    tags: ['Mobile App', 'QR Code Scanner', 'Restful API'],
    ...quickLeadsAssets,
  },
  {
    id: 'stylish',
    title: 'Stylish',
    description: 'Mobile ecommerce shopping application.',
    tags: ['Mobile App', 'UI/UX Design', 'Wireframe'],
    ...stylishAssets,
  },
  {
    id: 'logistics',
    title: 'Logistic Management System - Mobile Application',
    tags: ['Mobile App', 'Restful API', 'Firebase'],
    image: 'https://firebasestorage.googleapis.com/v0/b/interior-designer-7d03e.appspot.com/o/kp.png?alt=media&token=bf078843-b74e-4e79-b366-97980e854144',
    screenshots: [],
  },
  {
    id: 'tradeview',
    title: 'Tradeview - Stock Market Analysis Mobile Application',
    tags: ['Mobile App', 'Stock Market Analysis', 'Restful API'],
    image: 'https://firebasestorage.googleapis.com/v0/b/interior-designer-7d03e.appspot.com/o/tradeview.png?alt=media&token=0e8d1890-1c59-4227-bb4e-bfe0516ce639',
    screenshots: [],
  },
];

export const featuredProjects = projects.slice(0, 3);
