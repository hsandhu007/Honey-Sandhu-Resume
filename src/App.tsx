import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useScroll, useTransform, MotionConfig, type MotionValue } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';

const EMAIL = 'Hnysandhu50@gmail.com';
const PHONE = '+971 56 634 5417';
const HEADING = 'hero-heading font-black uppercase leading-none tracking-tight text-center';
const BIG = { fontSize: 'clamp(3rem, 12vw, 160px)' };
const ROUND = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';
const TOP_ROUND = 'rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]';

function FadeIn({ children, delay = 0, duration = 0.7, x = 0, y = 30, className }:
  { children: ReactNode; delay?: number; duration?: number; x?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}>
      {children}
    </motion.div>
  );
}

function Magnet({ children, padding = 150, strength = 3 }: { children: ReactNode; padding?: number; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, on: false });
  useEffect(() => {
    const move = (e: MouseEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const on = Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding;
      setPos(on ? { x: dx / strength, y: dy / strength, on } : { x: 0, y: 0, on });
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [padding, strength]);
  return (
    <div ref={ref} style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`, willChange: 'transform',
      transition: pos.on ? 'transform 0.3s ease-out' : 'transform 0.6s ease-in-out' }}>
      {children}
    </div>
  );
}

const ContactButton = () => (
  <a href={`mailto:${EMAIL}`}
    className="inline-block shrink-0 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
    style={{ background: 'linear-gradient(123deg,#18011F 7%,#B600A8 37%,#7621B0 72%,#BE4C00 100%)',
      boxShadow: '0px 4px 4px rgba(181,1,167,0.25), 4px 4px 12px #7721B1 inset', outline: '2px solid white', outlineOffset: '-3px' }}>
    Contact Me
  </a>
);

function Hero() {
  return (
    <section className="h-screen min-h-[600px] flex flex-col relative" style={{ overflowX: 'clip' }}>
      <FadeIn y={-20} className="relative z-20">
        <nav className="flex justify-between px-6 md:px-10 pt-6 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem]">
          {['About', 'Services', 'Projects', 'Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="hover:opacity-70 transition-opacity duration-200">{l}</a>
          ))}
        </nav>
      </FadeIn>
      <div className="overflow-hidden">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[12vw] sm:text-[13vw] md:text-[13.5vw] mt-6 sm:mt-4 md:-mt-2">
            Hi, i&apos;m honey
          </h1>
        </FadeIn>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 w-[250px] sm:w-[300px] md:w-[360px] lg:w-[420px]">
        <FadeIn delay={0.6}>
          <Magnet>
            <img src="https://raw.githubusercontent.com/hsandhu007/Honey-Sandhu-Resume/main/Gemini_Generated_Image_70d3f3d0871edf50.png" alt="Honey Sandhu" className="w-full rounded-t-[999px] rounded-b-[40px]" />
          </Magnet>
        </FadeIn>
      </div>
      <div className="mt-auto flex justify-between items-end gap-4 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
        <FadeIn delay={0.35} y={20}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>
            a warehouse &amp; quality professional driven by building sharp teams and smarter tools
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}><ContactButton /></FadeIn>
      </div>
    </section>
  );
}


function CharacterJourney() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 0.5, 1], ['-7vw', '5vw', '17vw']);
  const y = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ['5vh', '-2vh', '4vh', '-2vh', '3vh']);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-16, 0, 14]);
  const rotateZ = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [-2, 2, -2, 2, -1]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.78, 1, 1.12]);
  const first = useTransform(scrollYProgress, [0, 0.18, 0.34], [0.25, 1, 0.25]);
  const second = useTransform(scrollYProgress, [0.32, 0.52, 0.7], [0.25, 1, 0.25]);
  const third = useTransform(scrollYProgress, [0.66, 0.84, 1], [0.25, 1, 1]);
  return (
    <section ref={ref} className="character-journey relative" aria-label="Career journey">
      <div className="character-journey-sticky sticky top-0 min-h-screen overflow-hidden flex items-center">
        <div className="journey-grid absolute inset-0" />
        <div className="journey-glow journey-glow-one absolute" />
        <div className="journey-glow journey-glow-two absolute" />
        <div className="absolute left-6 sm:left-10 top-10 sm:top-14 z-20 max-w-[520px]">
          <p className="text-xs sm:text-sm tracking-[0.35em] uppercase text-[#D7E2EA]/60 mb-4">The journey so far</p>
          <h2 className="font-black uppercase leading-[0.88] text-[#D7E2EA]" style={{fontSize:'clamp(2.5rem,7vw,6.5rem)'}}>Built through<br/><span className="journey-accent">every move.</span></h2>
        </div>
        <div className="journey-floor absolute left-0 right-0 bottom-[10%]" />
        <motion.div className="journey-person absolute z-10 left-[8%] sm:left-[16%] bottom-[11%] w-[48vw] max-w-[430px] min-w-[230px]"
          style={{ x, y, rotateY, rotateZ, scale, transformPerspective: 1000 }}>
          <div className="journey-person-shadow" />
          <img
            src="https://raw.githubusercontent.com/hsandhu007/Honey-Sandhu-Resume/main/Gemini_Generated_Image_70d3f3d0871edf50.png"
            alt="Honey Sandhu — portrait"
            className="relative z-10 w-full h-auto object-contain"
            loading="lazy"
          />
        </motion.div>
        <div className="journey-milestones absolute z-20 right-5 sm:right-10 md:right-[9%] top-[31%] w-[min(46vw,490px)] flex flex-col gap-5 sm:gap-8">
          <motion.article style={{opacity:first}} className="journey-milestone">
            <span>01 / THE FOUNDATION</span><h3>Warehouse operations</h3>
            <p>Learning the operation from the ground up — pace, accuracy and execution.</p>
          </motion.article>
          <motion.article style={{opacity:second}} className="journey-milestone">
            <span>02 / LEADING QUALITY</span><h3>Audit &amp; team leadership</h3>
            <p>Driving standards, coaching teams and turning root-cause findings into action.</p>
          </motion.article>
          <motion.article style={{opacity:third}} className="journey-milestone">
            <span>03 / WHAT'S NEXT</span><h3>Smarter workflows</h3>
            <p>Connecting operations, data and digital tools to make work better.</p>
          </motion.article>
        </div>
        <div className="absolute bottom-7 left-6 sm:left-10 z-20 text-[#D7E2EA]/50 text-[10px] sm:text-xs uppercase tracking-[0.28em]">Scroll to move through the journey <span aria-hidden>↓</span></div>
      </div>
    </section>
  );
}

const GIFS = ('space-voyage-preview-eECLH3Yc codenest-preview-Cgppc2qV vex-ventures-preview-BczMFIiw stellar-ai-v2-preview-DjvxjG3C ' +
  'asme-preview-B_nGDnTP transform-data-preview-Cx5OU29N vitara-preview-Cjz2QYyU terra-preview-BFjrCr7T skyelite-preview-DHaZIgUv ' +
  'aethera-preview-DknSlcTa designpro-preview-D8c5_een stellar-ai-preview-D3HL6bw1 xportfolio-preview-D4A8maiC orbit-web3-preview-BXt4OttD ' +
  'nexora-preview-cx5HmUgo evr-ventures-preview-DZxeVFEX planet-orbit-preview-DWAP8Z1P new-era-preview-CocuDUm9 wealth-preview-B70idl_u ' +
  'luminex-preview-CxOP7ce6 celestia-preview-0yO3jXO8').split(' ').map(n => `https://motionsites.ai/assets/hero-${n}.gif`);

function Marquee() {
  const ref = useRef<HTMLElementTagNameMap['section']>(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const top = ref.current.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - top + window.innerHeight) * 0.3);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const row = (imgs: string[], x: number) => (
    <div className="flex gap-3 w-max" style={{ transform: `translateX(${x}px)`, willChange: 'transform' }}>
      {[...imgs, ...imgs, ...imgs].map((src, i) => (
        <img key={i} src={src} alt="" loading="lazy" className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover" />
      ))}
    </div>
  );
  return (
    <section ref={ref} className="flex flex-col gap-3 pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden">
      {row(GIFS.slice(0, 11), offset - 200)}
      {row(GIFS.slice(11), -(offset - 200))}
    </section>
  );
}

function Char({ c, progress, range }: { c: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative">
      <span className="invisible">{c}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>{c}</motion.span>
    </span>
  );
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  let n = 0;
  return (
    <p ref={ref} aria-label={text} className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
      style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}>
      {text.split(' ').map((word, w) => {
        const start = n; n += word.length + 1;
        return (
          <span key={w} aria-hidden>
            <span className="inline-block">
              {[...word].map((c, i) => (
                <Char key={i} c={c} progress={scrollYProgress} range={[(start + i) / text.length, (start + i + 1) / text.length]} />
              ))}
            </span>{' '}
          </span>
        );
      })}
    </p>
  );
}

const A = 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/';
const DECOR: [string, string, number, number][] = [
  ['moon_icon.11395d36', 'w-[120px] sm:w-[160px] md:w-[210px] top-[4%] left-[1%] sm:left-[2%] md:left-[4%]', 0.1, -80],
  ['p59_1.4659672e', 'w-[100px] sm:w-[140px] md:w-[180px] bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]', 0.25, -80],
  ['lego_icon-1.703bb594', 'w-[120px] sm:w-[160px] md:w-[210px] top-[4%] right-[1%] sm:right-[2%] md:right-[4%]', 0.15, 80],
  ['Group_134-1.2e04f3ce', 'w-[130px] sm:w-[170px] md:w-[220px] bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]', 0.3, 80],
];

function About() {
  return (
    <section id="about" className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 gap-16 sm:gap-20 md:gap-24">
      {DECOR.map(([f, cls, delay, x]) => (
        <FadeIn key={f} delay={delay} x={x} y={0} duration={0.9} className={`absolute ${cls}`}>
          <img src={`${A}${f}.png`} alt="" className="w-full" />
        </FadeIn>
      ))}
      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn y={40}><h2 className={HEADING} style={BIG}>About me</h2></FadeIn>
        <AnimatedText text="With more than seven years in warehouse operations, quality and training, I lead 13 internal auditors and 2 trainers at Noon.com. I find the root cause, coach the team and build the tools that cut rework. Let's build something better together!" />
      </div>
      <div className="relative z-10"><ContactButton /></div>
    </section>
  );
}

const SERVICES = [
  ['Quality Assurance', 'Internal audits, 5S and SOP compliance, with corrective actions tracked to closure. Non-compliance reduced by 20%.'],
  ['Team Leadership', 'Workload planning, output monitoring and coaching for a team of auditors and trainers.'],
  ['Training', 'Onboarding and capability development supporting 4,000+ employees, plus soft-skills sessions.'],
  ['Root Cause Analysis', 'Customer and seller complaints, recurring failures and stock discrepancies traced to their source.'],
  ['Digital Tools', 'Dashboards and workflow tools built with JavaScript, BigQuery, Sheets and AI assistance.'],
];

const Services = () => (
  <section id="services" className={`bg-white text-[#0C0C0C] ${TOP_ROUND} px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32`}>
    <h2 className="font-black uppercase text-center leading-none mb-16 sm:mb-20 md:mb-28" style={BIG}>Services</h2>
    <div className="max-w-5xl mx-auto">
      {SERVICES.map(([name, text], i) => (
        <FadeIn key={name} delay={i * 0.1}>
          <div className="flex items-center gap-6 md:gap-12 py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,0.15)]">
            <span className="font-black leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>0{i + 1}</span>
            <div>
              <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>{name}</h3>
              <p className="font-light leading-relaxed max-w-2xl opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>{text}</p>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  </section>
);

const img = (id: string) => 'https://images.higgs.ai/?default=1&output=webp&url=' + encodeURIComponent(
  `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260412_${id}.png`) + '&w=1280&q=85';

const PROJECTS = [
  { tag: 'Quality, 20% less non-compliance', name: 'Audit Performance Reviews', images: [
    '055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db', '055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8', '055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327'] },
  { tag: 'Process, 15–25% better recovery', name: 'Salvage Recovery', images: [
    '055654_911201c5-36d9-4bc6-bac7-331adfce159f', '055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1', '055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea'] },
  { tag: 'Digital, less rework', name: 'Dashboards & Tools', images: [
    '055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f', '060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b', '055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee'] },
];

function Card({ p, i, progress }: { p: typeof PROJECTS[number]; i: number; progress: MotionValue<number> }) {
  const total = PROJECTS.length;
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - 1 - i) * 0.03]);
  const pic = `w-full object-cover ${ROUND}`;
  return (
    <div className="h-[85vh] sticky top-24 md:top-32">
      <motion.article style={{ scale, top: i * 28, transformOrigin: 'top' }}
        className={`relative border-2 border-[#D7E2EA] bg-[#0C0C0C] text-[#D7E2EA] p-4 sm:p-6 md:p-8 ${ROUND}`}>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-4 md:gap-8">
            <span className="font-black leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>0{i + 1}</span>
            <div>
              <p className="font-light">{p.tag}</p>
              <h3 className="font-medium uppercase text-lg md:text-3xl">{p.name}</h3>
            </div>
          </div>
          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(p.name)}`}
            className="rounded-full border-2 border-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10">
            Ask About It
          </a>
        </div>
        <div className="flex gap-3 sm:gap-4">
          <div className="w-[40%] flex flex-col gap-3 sm:gap-4">
            <img src={img(p.images[0])} alt="" className={pic} style={{ height: 'clamp(130px, 16vw, 230px)' }} />
            <img src={img(p.images[1])} alt="" className={pic} style={{ height: 'clamp(160px, 22vw, 340px)' }} />
          </div>
          <div className="w-[60%] relative">
            <img src={img(p.images[2])} alt="" className={`absolute inset-0 h-full ${pic}`} />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section id="projects" className={`relative z-10 bg-[#0C0C0C] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 py-20 ${TOP_ROUND}`}>
      <h2 className={`${HEADING} mb-16`} style={BIG}>Project</h2>
      <div ref={ref}>
        {PROJECTS.map((p, i) => <Card key={p.name} p={p} i={i} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
        <Hero /><CharacterJourney /><Marquee /><About /><Services /><Projects />
        <footer id="contact" className="flex flex-col items-center gap-6 py-20 px-5 text-[#D7E2EA]">
          <ContactButton />
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-2"><Mail size={18} />{EMAIL}</a>
          <a href={`tel:${PHONE.replace(/ /g, '')}`} className="flex items-center gap-2"><Phone size={18} />{PHONE}</a>
        </footer>
      </main>
    </MotionConfig>
  );
}
