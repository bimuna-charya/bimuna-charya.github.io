import { cvUrl, employer, profile, socials } from '../data/portfolio';
import { Icons } from '../utils/icons';
import { SocialLinks } from './common/SectionHeader';

export default function Hero() {
  return <section id="home" className="intro" tabIndex={-1}>
    <div className="intro-width intro-grid">
      <div className="intro-copy">
        <p className="working">Currently working at {employer}</p>
        <h1><span>Hello, I'm</span>Bimun Acharya<span className="period">.</span></h1>
        <p className="headline">Full-Stack Developer · Banking Technology &amp; Network Security</p>
        <p>{profile.intro}</p>
        <div className="actions">
          <a href="#projects" className="purple-button">View Projects</a>
          <a href={cvUrl} download className="outline-button"><Icons.download />Download CV</a>

        </div>
        <div className="actions social"><SocialLinks links={socials} /><a href="#contact"><Icons.email />Contact Me</a></div>
      </div>
      <img className="intro-photo" src="/assets/bimun-acharya.jpg" width="1102" height="1427" alt="Bimun Acharya in a navy suit and tie" fetchPriority="high" />
    </div>
  </section>;
}
