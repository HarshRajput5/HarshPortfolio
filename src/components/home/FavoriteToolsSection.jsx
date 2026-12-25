import '../../styles/components/home/FavoriteToolsSection.css';
import './FavoriteToolsMarquee.css';
import Reveal from '../Reveal';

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
  const marqueeTools = [...tools, ...tools];

  return (
    <section className="favtools-section" id="skills">
      <Reveal>
        <div className="favtools-label">Current tools</div>
        <h2 className="favtools-heading">Tools behind my work</h2>
      </Reveal>
      <div className="favtools-marquee" aria-label="Tools marquee">
        <div className="favtools-marquee-track">
          {marqueeTools.map((tool, index) => (
            <div
              className="favtools-card"
              key={`${tool.name}-${index}`}
              aria-hidden={index >= tools.length ? 'true' : undefined}
            >
              <div className="favtools-icon-bg">
                <img src={tool.img} alt={index < tools.length ? tool.name : ''} className="favtools-icon" />
              </div>
              <div className="favtools-name">{tool.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
