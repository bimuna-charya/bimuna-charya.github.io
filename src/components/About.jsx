import Section, { CardTitle } from './common/SectionHeader';
import { profile, specialties } from '../data/portfolio';

export default function About() {
  return <Section id="about" title="About Me">
    <div className="bio">{profile.about.map(text => <p key={text}>{text}</p>)}</div>
    <div className="cards three">{specialties.map(group =>
      <article className="card" key={group.title}>
        <CardTitle {...group} />
        <ul className="bullets">{group.items.map(item => <li key={item}>{item}</li>)}</ul>
      </article>)}</div>
  </Section>;
}
