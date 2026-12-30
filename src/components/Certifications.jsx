import { useRef, useState } from 'react';
import { certificates } from '../data/portfolio';
import Section, { CardTitle } from './common/SectionHeader';

function CertificateCard({certificate}) {
  const {title, category, status, image} = certificate;
  const dialog = useRef(null);
  const [zoom,setZoom] = useState(100);
  return <article className="card credential">
    <div className="meta"><span>{category}</span><span className="badge">{status}</span></div>
    <CardTitle icon="graduation" title={title} />
    {image && <>
      <button className="outline-button" onClick={() => dialog.current.showModal()}>
        View Certificate
      </button>
      <dialog ref={dialog} aria-label={title} onClose={() => setZoom(100)}>
        <div className="meta"><h3>{title}</h3><button onClick={() => dialog.current.close()}>Close</button></div>
        <div className="actions">
          <button disabled={zoom <= 75} onClick={() => setZoom(zoom-25)}>Zoom out</button>
          <output aria-live="polite">{zoom}%</output>
          <button disabled={zoom >= 300} onClick={() => setZoom(zoom+25)}>Zoom in</button>
          <a href={image} download>Download Certificate</a>
        </div>
        <div className="preview" tabIndex={0}>
          <img style={{width:zoom+'%'}} src={image} alt={title+' certificate of completion'} />
        </div>
      </dialog>
    </>}
  </article>;
}

export default function Certifications() {
  return <Section id="certifications" title="Certifications and Professional Training">
    <div className="cards three">{certificates.map(c => <CertificateCard key={c.title} certificate={c} />)}</div>
  </Section>;
}
