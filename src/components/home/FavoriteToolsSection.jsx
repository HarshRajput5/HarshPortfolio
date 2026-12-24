import '../../styles/components/home/FavoriteToolsSection.css';

const tools = [
  {
    name: 'Flutter',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
  },
  {
    name: 'Dart',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg',
  },
  {
    name: 'Firebase',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  },
  {
    name: 'Figma',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
  },
  {
    name: 'Git',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  },
  {
    name: 'VS Code',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
  },
];


export default function FavoriteToolsSection() {
  return (
    <section className="favtools-section"  id="skills">
      <div className="favtools-label">Current tools</div>
      <h2 className="favtools-heading">
        Tools behind my work
      </h2>
      <div className="favtools-row">
        {tools.map((tool) => (
          <div className="favtools-card" key={tool.name}>
            <div className="favtools-icon-bg">
              <img src={tool.img} alt={tool.name} className="favtools-icon" />
            </div>
            <div className="favtools-name">{tool.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
} 