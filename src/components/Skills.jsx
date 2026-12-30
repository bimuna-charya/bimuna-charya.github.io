import { FaDatabase, FaPython, FaReact, FaShieldAlt, FaLock } from 'react-icons/fa';
import { SiFastapi, SiTypescript } from 'react-icons/si';
import Section, { CardTitle, Tags } from './common/SectionHeader';
import { skillGroups } from '../data/portfolio';

/** @type {[string, import("react-icons").IconType][]} */
const core = [
  ['Microsoft SQL Server', FaDatabase], ['Python', FaPython], ['FastAPI', SiFastapi],
  ['React', FaReact], ['TypeScript', SiTypescript], ['FortiGate', FaShieldAlt], ['FortiClient', FaLock],
];
const foundational = skillGroups.flatMap(group => group.items)
  .filter(name => name.endsWith(' fundamentals')).map(name => name.replace(' fundamentals', ''));
const groups = skillGroups.map(group => ({
  ...group,
  items: group.items.filter(name => !name.endsWith(' fundamentals') && name !== 'SQL Server Management Studio'),
}));

function SkillCard({group}) {
  return <article className="card"><CardTitle {...group} /><Tags items={group.items} /></article>;
}

export default function Skills() {
  return <Section id="skills" title="Technical Skills">
    <ul className="core-stack" aria-label="Technologies used in my enterprise work">
      {core.map(([name,icon]) => {
        const Icon = icon;
        return <li key={name}><Icon aria-hidden />{name}</li>;
      })}
    </ul>
    <div className="cards">{groups.map(group => <SkillCard key={group.title} group={group} />)}</div>
    <div className="foundations"><h3>Foundational knowledge</h3><Tags items={foundational} /></div>
  </Section>;
}
