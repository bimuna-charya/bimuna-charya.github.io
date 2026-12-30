import { socials } from '../data/portfolio';
import { SocialLinks } from './common/SectionHeader';

export default function Footer() {
  return <footer><div className="intro-width actions">
    <a href="#home">© {new Date().getFullYear()} Bimun Acharya</a><SocialLinks links={socials} />
  </div></footer>;
}
