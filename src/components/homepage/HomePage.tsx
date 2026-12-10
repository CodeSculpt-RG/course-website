'use client';
import Image from 'next/image';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';

const stages=[['Learn the Fundamentals','Understand printers, materials and the process behind a successful first print.','Machines and materials','/images/hero-course.webp'],['Design and Model','Explore how digital ideas become practical, printable product concepts.','Digital modelling','/images/learning-cad.webp'],['Print and Create','Prepare files, work with materials and evaluate finished products.','Practical manufacturing','/images/learning-print.webp'],['Explore Business Opportunities','Learn how products, pricing and customer needs shape a viable business.','Business fundamentals','/images/manufacturing-studio.webp']];
const audiences=[['Beginners & Students','Build a clear foundation and turn curiosity into practical making skills.'],['Working Professionals','Explore a practical product business alongside your career.'],['Designers & Creators','Move from digital concepts to useful, tangible products.'],['Entrepreneurs & Business Owners','Understand product development, production and business fundamentals.']];
const areas=['3D Modelling','Slicing Software','FDM Printing','Materials','Product Design','Digital Manufacturing'];
const audienceImages = [
 '/images/audience-workshop.webp',
 '/images/audience-professionals.webp',
 '/images/audience-designers.webp',
 '/images/audience-entrepreneurs.webp',
];
function Brand(){return <span className="hp-brand"><i><b/><b/><b/></i><span>3D Printing<small>Millionaire</small></span></span>}
function Heading({eyebrow,title,center=false,copy='Practical learning designed to help you understand the technology, create real products and explore meaningful applications.'}:{eyebrow:string;title:React.ReactNode;center?:boolean;copy?:string}){return <header className={`hp-heading ${center?'center':''}`}><span>{eyebrow}</span><h2>{title}</h2><p>{copy}</p></header>}
function ToolRows(){return <div className="hp-tool-rows">{[0,1].map(row=><div key={row}>{[...areas,...areas].map((name,i)=><span key={`${row}-${i}`}><i>{['◇','◫','⬡','◉','⌁','✣'][i%6]}</i>{name}</span>)}</div>)}</div>}

const printSteps = ['Concept', 'Design', 'Preparation', 'Printing', 'Finished product'];
const storyImages = [
 '/images/hero-creator.webp',
 '/images/audience-workshop.webp',
 '/images/audience-entrepreneurs.webp',
 '/images/audience-designers.webp',
];

function PrintDiagram() {
 return <div className="hp-print-diagram">
  <svg viewBox="0 0 320 124" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
   <path d="M72 98V19h176v79M56 104h208v9H56zM72 46h176"/>
   <path className="hp-print-nozzle" d="M149 35h22v22l-8 10h-6l-8-10z"/>
   <g className="hp-print-layers">
    <path d="M125 97h70m-62-7h54m-48-7h42m-35-7h28"/>
   </g>
  </svg>
  <ol>{printSteps.map(step => <li key={step}>{step}</li>)}</ol>
 </div>;
}

export function HomePage(){
 const [menu,setMenu]=useState(false),[drop,setDrop]=useState(false),[stage,setStage]=useState(0),[audience,setAudience]=useState(0),[scrolled,setScrolled]=useState(false),[slide,setSlide]=useState(0); const nav=useRef<HTMLElement>(null);
 useEffect(()=>{const scroll=()=>setScrolled(scrollY>72),click=(e:MouseEvent)=>{if(!nav.current?.contains(e.target as Node))setDrop(false)},key=(e:KeyboardEvent)=>{if(e.key==='Escape'){setDrop(false);setMenu(false)}};scroll();addEventListener('scroll',scroll,{passive:true});document.addEventListener('click',click);document.addEventListener('keydown',key);return()=>{removeEventListener('scroll',scroll);document.removeEventListener('click',click);document.removeEventListener('keydown',key)}},[]);
 const storyTrack = useRef<HTMLDivElement>(null);
 const homepage = useRef<HTMLElement>(null);
 useEffect(() => {
  if (CSS.supports('animation-timeline: view()')) return;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const elements = homepage.current?.querySelectorAll('.hp-showcase, .hp-phone');
  if (!elements?.length) return;
  let frame = 0;
  function schedule() {
   if (frame) return;
   frame = requestAnimationFrame(() => {
    frame = 0;
    elements?.forEach((element) => {
     if (!(element instanceof HTMLElement)) return;
     const bounds = element.getBoundingClientRect();
     const progress = Math.max(0, Math.min(1, (innerHeight - bounds.top) / (0.45 * (innerHeight + bounds.height))));
     element.style.setProperty('--scroll-progress', String(preference.matches ? 1 : progress));
     element.classList.add('hp-motion-fallback');
    });
   });
  }
  schedule();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  preference.addEventListener('change', schedule);
  return () => {
   cancelAnimationFrame(frame);
   window.removeEventListener('scroll', schedule);
   window.removeEventListener('resize', schedule);
   preference.removeEventListener('change', schedule);
   elements.forEach((element) => element.classList.remove('hp-motion-fallback'));
  };
 }, []);
 function moveStory(direction: number) {
  const nextSlide = (slide + direction + 4) % 4;
  setSlide(nextSlide);
  const track = storyTrack.current;
  const card = track?.children[nextSlide];
  if (track && card) {
   track.scrollTo({
    left: track.scrollLeft + card.getBoundingClientRect().left - track.getBoundingClientRect().left,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
   });
  }
 }
 return <main className="hp" ref={homepage}>
  <header className={`hp-nav-wrap ${scrolled?'is-floating':''}`}><nav className="hp-nav hp-shell" ref={nav} aria-label="Primary navigation"><Link href="/" className="hp-logo" aria-label="3D Printing Millionaire home"><Brand/></Link><button className="hp-menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="hp-links"><span/><span/><span/><i className="sr-only">Toggle menu</i></button><div className={`hp-links ${menu?'open':''}`} id="hp-links"><button onClick={()=>setDrop(!drop)} aria-expanded={drop}>Programs <span>⌄</span></button><a href="#audience">Who It&apos;s For</a><a href="#journey">How It Works</a><a href="#tools">Resources</a><Link href="/workshop">Workshops</Link></div><div className="hp-nav-actions"><a className="hp-btn outline" href="#journey">Explore Programs</a><Link className="hp-btn" href="/workshop">Join Workshop</Link></div>{drop&&<div className="hp-dropdown"><p>Explore the learning journey</p>{stages.map((x,i)=><button key={x[0]} onClick={()=>{setStage(i);setDrop(false);location.hash='journey'}}><i>0{i+1}</i>{x[0]}</button>)}</div>}</nav></header>
  <section className="hp-hero" id="top"><div className="hp-light-columns"/><div className="hp-hero-copy hp-shell"><span className="hp-eyebrow"><i/> Your Gateway to the World of 3D Printing</span><h1>Turn Your Ideas Into <strong>Reality.</strong><br/><strong>Master 3D Printing.</strong> Create Real Products.<br/><strong>Build Your Own Business.</strong></h1><p>Learn practical 3D printing skills, explore product design, and discover how to transform your ideas into real-world products and business opportunities.</p><div className="hp-actions"><a className="hp-btn outline" href="#journey">Explore Programs</a><Link className="hp-btn" href="/workshop">Join Workshop →</Link></div></div>
   <div className="hp-hero-world hp-shell"><article className="hp-float hp-course"><div><Image src="/images/hero-course.webp" alt="A learner working with a 3D printer and modelling software" fill priority sizes="256px"/></div><strong>3D Printing &amp;<br/>Product Design</strong><small>Learn · Design · Print</small><span><i/></span></article><div className="hp-float hp-portrait"><Image src="/images/hero-creator.webp" alt="Indian product creator examining a printed object" fill priority sizes="206px"/></div><div className="hp-workflow">{['Design','Prepare','Print','Review'].map((x,i)=><span key={x}><i>{i+1}</i><b>{x}</b></span>)}</div><div className="hp-product-card"><span className="hp-product-shape"><Image src="/images/finished-print.webp" alt="Finished violet 3D-printed pencil cup" fill sizes="125px"/></span><small>Finished product</small></div><Link href="/workshop" className="hp-float hp-workshop"><i>▶</i><span><b>3D Printing Workshop</b><small>Explore practical learning.</small></span><strong>→</strong></Link><div className="hp-float hp-path"><small>YOUR LEARNING JOURNEY</small><div className="hp-path-chart"><i/><i/><i/><i/></div><div>{['Idea','Design','Print','Product'].map(x=><b key={x}>{x}</b>)}</div></div>
    <div className="hp-showcase"><aside><Brand/><nav><b>Learning path</b><span className="active">Overview</span><span>Design lab</span><span>Print setup</span><span>Materials</span></nav><small>Practical workshop</small></aside><div className="hp-dashboard"><header><span>Continue learning</span><i>•••</i></header><div className="hp-lesson"><figure><Image src="/images/learning-demonstration.webp" alt="Instructor demonstrating a desktop 3D printer to a learner" fill sizes="600px"/><span className="hp-lesson-label">Workshop demonstration</span></figure><div><small>FOUNDATIONS</small><b>From digital idea to physical object</b><span><i/></span></div></div><div className="hp-dashboard-row"><article><small>DESIGN LAB</small><b>Build a printable model</b><div className="hp-wire-model"/></article><article><small>MATERIAL GUIDE</small><b>Choose for the job</b><div className="hp-materials"><i/><i/><i/></div></article></div></div><div className="hp-flow"><small>PRINT JOURNEY</small><b>From idea to object</b>{['Design your idea','Prepare your model','Start printing','Review the result'].map((x,i)=><span key={x}><i>{i+1}</i>{x}</span>)}</div></div>
   </div>
  </section>
  <section className="hp-tools" id="tools"><p>Explore the technology behind modern 3D printing</p><ToolRows/></section>
<section className="hp-section hp-journey" id="journey"><div className="hp-shell"><div className="hp-split-heading"><Heading eyebrow="THE COMPLETE JOURNEY" title={<>More Than Just Learning.<br/><strong>A Complete 3D Printing Journey.</strong></>}/></div><div className="hp-tabs" role="tablist">{stages.map((x,i)=><button key={x[0]} role="tab" aria-selected={stage===i} onClick={()=>setStage(i)}><i>0{i+1}</i>{x[0]}</button>)}</div><article key={stage} className="hp-stage" data-stage={stage} role="tabpanel"><div><span>0{stage+1}</span><h3>{stages[stage][0]}</h3><p>{stages[stage][1]}</p><ul><li>{stages[stage][2]}</li><li>Practical demonstrations</li><li>Real-world applications</li></ul><Link href="/workshop">Explore the workshop →</Link></div><figure><Image src={stages[stage][3]} alt="Practical 3D printing learning environment" fill sizes="(max-width:800px) 100vw,52vw"/><figcaption><small>LEARN BY MAKING</small><b>{stages[stage][0]}</b><span>Idea <i/> Design <i/> Print</span></figcaption></figure></article></div></section>
  <section className="hp-section hp-audience" id="audience"><div className="hp-shell"><Heading center eyebrow="WHO IT'S FOR" title={<>Built for People Who<br/><strong>Want to Create More.</strong></>}/><div className="hp-audience-tabs" role="tablist">{audiences.map((x,i)=><button role="tab" aria-selected={audience===i} key={x[0]} onClick={()=>setAudience(i)}>{x[0]}</button>)}</div><article key={audience} className="hp-audience-panel"><Image src={audienceImages[audience]} alt="" fill sizes="(max-width:800px) 100vw,1250px"/><div><small>FOR {audiences[audience][0].toUpperCase()}</small><h3>Learn it. Make it.<br/>Build on it.</h3><p>{audiences[audience][1]}</p><Link href="/workshop">Explore the workshop →</Link></div></article></div></section>
  <section className="hp-dark"><div className="hp-dark-orb"/><div className="hp-shell"><Heading center eyebrow="PRACTICAL BY DESIGN" title={<>From Your First Idea<br/><strong>to Your First Product.</strong></>} copy="Build practical understanding across design, preparation, printing and real-world product creation."/><article className="hp-dark-main"><div><span>01 · DESIGN TO PRINT</span><h3>A clear workflow for turning concepts into objects.</h3><p>Move through the decisions that shape a printable design, a reliable setup and a finished result.</p><div className="hp-dark-steps">{['Shape the idea','Prepare the model','Print and review'].map((x,i)=><b key={x}><i>{i+1}</i>{x}</b>)}</div></div><figure><Image src="/images/manufacturing-studio.webp" alt="Small additive manufacturing studio with desktop 3D printers" fill sizes="600px"/><PrintDiagram/></figure></article><div className="hp-dark-grid"><article><span>02 · PRODUCT DEVELOPMENT</span><h3>Create with confidence.</h3><p>Understand how prototypes, materials and iteration support better products.</p><div className="hp-blueprint"><i/><i/><i/></div></article><article><span>03 · PRACTICAL APPLICATIONS</span><h3>Think beyond the print.</h3><p>Explore useful products, manufacturing decisions and business fundamentals.</p><div className="hp-object"><i/><i/></div></article></div><div className="hp-support"><h2>Structured learning.<br/><strong>Practical understanding.</strong></h2><div><p>Follow a connected learning path built around clear explanations and real applications.</p><span>Guided learning resources</span><span>Practical demonstrations</span><span>Real-world applications</span></div></div></div></section>
  <section className="hp-section hp-ecosystem"><div className="hp-shell"><div className="hp-split-copy"><h2>Connected to the<br/><strong>technology ecosystem.</strong></h2><p>Build familiarity with the tools, materials and processes that connect modern product design and digital manufacturing.</p></div><ToolRows/></div></section>
  <section className="hp-section hp-skills"><div className="hp-shell"><Heading center eyebrow="SKILLS THAT CONNECT" title={<>Essential Skills.<br/><strong>Real-World Capabilities.</strong></>}/><div className="hp-skill-grid">{[['◇','Product Design','Shape useful ideas into product concepts.'],['◫','Print Preparation','Prepare models, settings and materials.'],['⬡','Practical Manufacturing','Create and review finished products.'],['↗','Business Fundamentals','Understand pricing, products and customers.']].map(x=><article key={x[1]}><i>{x[0]}</i><h3>{x[1]}</h3><p>{x[2]}</p></article>)}</div></div></section>
  <section className="hp-devices"><div className="hp-shell"><Heading center eyebrow="LEARN ACROSS DEVICES" title={<>A Connected Learning Experience.<br/><strong>Wherever You Are.</strong></>} copy="Explore the responsive workshop experience across the screens you already use."/><div className="hp-device-world">{[
      ['PLAN', 'Define a useful product', '/images/hero-course.webp'],
      ['DESIGN', 'Model your prototype', '/images/audience-designers.webp'],
      ['PREPARE', 'Check the print setup', '/images/audience-professionals.webp'],
      ['PRINT', 'Work through the process', '/images/manufacturing-studio.webp'],
      ['REVIEW', 'Inspect the finished print', '/images/finished-print.webp'],
    ].map(([label, title, source], i)=><div className={`hp-phone phone-${i}`} key={i}><span/><header><Brand/></header><main><small>{label}</small><b>{title}</b><div className="hp-phone-art"><Image src={source} alt="" fill sizes="200px"/></div></main></div>)}</div></div></section>
  <section className="hp-section hp-stories"><div className="hp-shell"><div className="hp-split-copy"><h2>Explore what people<br/><strong>create with 3D printing.</strong></h2><p>An editorial look at practical applications and the people who use additive manufacturing—without presenting generated imagery as student testimony.</p></div><div className="hp-story-track" ref={storyTrack}>{[['Product creators','From digital concepts to useful prototypes.'],['Workshop learners','Practical confidence begins with making.'],['Small manufacturers','Organised production for real products.'],['Independent designers','Ideas become tangible through iteration.']].map((x,i)=><article className={i===slide?'active':''} key={x[0]}><Image src={storyImages[i]} alt="" fill sizes="290px"/><div><small>EDITORIAL SHOWCASE</small><h3>{x[0]}</h3><p>{x[1]}</p></div></article>)}</div><div className="hp-story-controls"><button aria-label="Previous editorial card" onClick={()=>moveStory(-1)}>←</button><span>{slide+1} / 4</span><button aria-label="Next editorial card" onClick={()=>moveStory(1)}>→</button></div></div></section>
  <div className="hp-closing">
    <section className="hp-final" aria-labelledby="closing-title">
      <div className="hp-shell">
        <h2 id="closing-title">Ready to Turn Your Ideas Into Reality?</h2>
        <p>Take the next step towards understanding 3D printing, developing practical skills and exploring what you can create.</p>
        <div className="hp-actions">
          <Link className="hp-btn" href="/workshop">Join the Workshop</Link>
          <a className="hp-btn outline" href="#journey">Explore Programs</a>
        </div>
      </div>
    </section>
    <footer className="hp-footer">
      <div className="hp-shell hp-footer-grid">
        <div><Brand/><p>Explore 3D printing, practical product creation and entrepreneurial opportunities.</p></div>
        <div><b>Programs</b><a href="#journey">Learning Journey</a></div>
        <div><b>Resources</b><a href="#tools">Tools &amp; Technology</a></div>
        <div><b>Explore</b><a href="#audience">Who It&apos;s For</a></div>
        <div><b>Get Started</b><Link href="/workshop">Join Workshop</Link></div>
      </div>
      <div className="hp-shell hp-copy"><span>© 2026 3D Printing Millionaire</span><a href="#top">Back to top ↑</a></div>
      <div className="hp-footer-word" aria-hidden="true">3D Printing Millionaire</div>
    </footer>
  </div>
 </main>
}
