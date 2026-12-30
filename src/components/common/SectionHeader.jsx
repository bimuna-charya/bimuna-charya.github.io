import { motion, useReducedMotion } from 'framer-motion';
import { Icons } from '../../utils/icons';

export default function Section({id, title, description = '', children}) {
  const reduced = useReducedMotion();
  return <section id={id} aria-labelledby={id+'-title'} className="band">
    <div className="intro-width">
      <motion.h2 id={id+'-title'} initial={reduced ? false : {y:10,opacity:0.7}}
        whileInView={{y:0,opacity:1}} viewport={{once:true}}>{title}</motion.h2>
      {description && <p className="lead">{description}</p>}
      {children}
    </div>
  </section>;
}

export function CardTitle({icon,title}) {
  const Icon = Icons[icon];
  return <h3 className="card-title"><span className="symbol"><Icon aria-hidden /></span>{title}</h3>;
}

export function Tags({items}) {
  return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function SocialLinks({links}) {
  return links.map(({label,icon,href}) => {
    const Icon = Icons[icon];
    return <a key={label} href={href} target="_blank" rel="noreferrer"><Icon aria-hidden />{label}</a>;
  });
}
