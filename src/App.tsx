import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useScroll, useTransform, MotionConfig, type MotionValue } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, ArrowUpRight, Award, GraduationCap, BriefcaseBusiness, Database, ChartNoAxesCombined, Users, ClipboardCheck, Languages } from 'lucide-react';

const EMAIL = 'Hnysandhu50@gmail.com';
const PHONE = '+971 56 634 5417';
const NAV = ['About', 'Expertise', 'Experience', 'Credentials', 'Contact'];
const imageUrl = new URL('../Gemini_Generated_Image_70d3f3d0871edf50.png', import.meta.url).href;

function FadeIn({ children, delay = 0, y = 24, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }} transition={{ delay, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function ContactButton() {
  return <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-3 rounded-full bg-[#d7ff3f] px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#10120b] transition-transform hover:-translate-y-1">
    Contact Me <ArrowUpRight size={18} />
  </a>;
}

const stats = [
  ['7+ Years', 'Fulfilment & QA Experience'],
  ['13 + 2', 'Auditors & Trainers Led'],
  ['20% ↓', 'Non-Compliance Reduced'],
  ['4,000+', 'Employees Onboarded'],
  ['15–25%', 'Salvage Recovery Improvement'],
  ['10% ↑', 'New-Joiner Performance'],
  ['6x', 'Excellence Awards Won'],
  ['5S & RCA', 'Multi-Warehouse Audits'],
];

function Hero() {
  return <section className="relative flex min-h-[92vh] flex-col overflow-hidden px-5 pb-10 pt-6 sm:px-8 md:px-12">
    <nav className="relative z-20 flex flex-wrap items-center justify-between gap-4">
      <a href="#top" className="text-lg font-black tracking-tight">HONEY<span className="text-[#d7ff3f]">.</span></a>
      <div className="flex flex-wrap justify-end gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-widest text-white/70 sm:gap-x-8">
        {NAV.map(n => <a key={n} href={`#${n.toLowerCase()}`} className="transition-colors hover:text-[#d7ff3f]">{n}</a>)}
      </div>
    </nav>
    <div id="top" className="relative z-10 grid flex-1 items-center gap-8 pt-14 md:grid-cols-[1.2fr_.8fr] md:pt-10">
      <div className="order-2 md:order-1">
        <FadeIn><p className="mb-5 text-xs font-bold uppercase tracking-[.35em] text-[#d7ff3f]">Warehouse Operations · Quality Assurance · Leadership</p></FadeIn>
        <FadeIn delay={0.1}><h1 className="max-w-5xl text-[clamp(3.7rem,9vw,9rem)] font-black uppercase leading-[.86] tracking-[-.07em]">Honey<br/><span className="text-[#d7ff3f]">Sandhu</span></h1></FadeIn>
        <FadeIn delay={0.2}><p className="mt-7 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">Warehouse Specialist • 7+ Years in Fulfilment Operations, QA &amp; Leadership</p></FadeIn>
        <FadeIn delay={0.3} className="mt-8"><ContactButton /></FadeIn>
      </div>
      <FadeIn delay={0.25} className="order-1 mx-auto w-full max-w-[390px] md:order-2 md:max-w-[440px]">
        <div className="relative">
          <div className="absolute -inset-4 rounded-[48%_48%_30px_30px] border border-[#d7ff3f]/40" />
          <img src={imageUrl} alt="Honey Sandhu portrait" className="relative aspect-[4/5] w-full rounded-[48%_48%_28px_28px] object-cover object-top" />
          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/15 bg-[#171a12] px-5 py-4 shadow-2xl">
            <p className="text-2xl font-black text-[#d7ff3f]">7+ yrs</p><p className="text-[10px] uppercase tracking-widest text-white/60">Operations experience</p>
          </div>
        </div>
      </FadeIn>
    </div>
    <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map(([value, label], i) => <FadeIn key={label} delay={i * .04} className="rounded-2xl border border-white/10 bg-white/[.035] p-4 sm:p-5">
        <p className="text-2xl font-black text-[#d7ff3f] sm:text-3xl">{value}</p><p className="mt-1 text-xs leading-snug text-white/55">{label}</p>
      </FadeIn>)}
    </div>
  </section>;
}

const expertise = [
  ['Warehouse & Fulfilment Operations', 'End-to-end fulfilment oversight, inventory control, stock discrepancy investigations, route planning, and cross-functional stakeholder coordination across high-volume warehouses.'],
  ['Internal Audit & Quality Assurance', 'Multi-warehouse SOP and 5S compliance audits, non-conformance reporting, corrective action tracking to closure, and driving a 20% reduction in non-compliance.'],
  ['Team Leadership & L&D', 'Leading 13 internal auditors and 2 trainers, workforce planning, daily workload allocation, coaching, soft-skills training, and supporting onboarding for 4,000+ employees.'],
  ['Data Analytics & Digital Tools', 'KPI reporting and performance monitoring using WMS, BigQuery, Advanced Excel, and Google Sheets, plus building custom dashboards and internal tools with JavaScript and AI-assisted workflows.'],
  ['Root Cause Analysis & Process Excellence', 'Customer and seller complaint resolution, recurring trend analysis, and operational process redesign delivering 15–25% salvage recovery gains and reduced rework.'],
];

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <FadeIn className="mb-12"><p className="mb-3 text-xs font-bold uppercase tracking-[.3em] text-[#d7ff3f]">{eyebrow}</p><h2 className="text-5xl font-black uppercase leading-none tracking-[-.05em] sm:text-7xl">{title}</h2></FadeIn>;
}

function About() {
  return <section id="about" className="scroll-mt-8 border-t border-white/10 px-5 py-24 sm:px-8 md:px-12">
    <SectionTitle eyebrow="A little about me" title="About me" />
    <div className="grid gap-10 md:grid-cols-[.7fr_1.3fr]">
      <FadeIn><p className="text-sm font-semibold uppercase tracking-widest text-white/40">Operations mindset.<br/>People-first leadership.<br/>Continuous improvement.</p></FadeIn>
      <FadeIn delay={.1}><p className="max-w-4xl text-xl leading-[1.7] text-white/75 sm:text-2xl">Warehouse operations and quality assurance professional with 7+ years of progressive experience in fulfilment operations, internal auditing, team leadership, training, inventory control and process improvement. Currently leading 13 internal auditors and 2 trainers, delivering a 20% reduction in non-compliance, 15–25% improvement in salvage recovery, and a 10% improvement in new-joiner performance. Skilled in WMS, BigQuery, Excel, Google Sheets and developing digital dashboards and AI-assisted workflow tools.</p></FadeIn>
    </div>
  </section>;
}

function Expertise() {
  return <section id="expertise" className="scroll-mt-8 rounded-t-[36px] bg-[#f0f1e9] px-5 py-24 text-[#151710] sm:px-8 md:px-12">
    <SectionTitle eyebrow="What I bring" title="Expertise" />
    <div className="grid gap-4 md:grid-cols-2">
      {expertise.map(([title, desc], i) => <FadeIn key={title} delay={i * .06} className="rounded-3xl border border-black/10 bg-white/65 p-7 sm:p-9">
        <p className="mb-7 text-sm font-black text-[#778b27]">0{i + 1}</p><h3 className="mb-4 text-2xl font-black uppercase leading-tight">{title}</h3><p className="leading-relaxed text-black/65">{desc}</p>
      </FadeIn>)}
    </div>
  </section>;
}

const roles = [
  { company: 'Noon.com • Dubai, UAE', title: 'Supervisor — Internal Quality Assurance & Learning and Development', date: '03/2025 – Present', points: [
    'Lead 13 internal auditors and 2 trainers supporting warehouse operations, audit execution, team performance, training and process compliance.',
    'Plan daily workloads, allocate responsibilities, monitor team output and coach team members to improve productivity.',
    'Reduced non-compliance by 20% through weekly performance reviews, corrective actions and close coordination with operations teams.',
    'Supported onboarding and capability development for 4,000+ employees, contributing to a 10% improvement in new-joiner performance.',
    'Improved salvage recovery by 15–25% through process changes and cross-functional team coordination.',
    'Conduct 5S audits across multiple warehouses and track corrective actions through to closure.',
    'Review customer complaints and recurring failures, maintain root cause analysis (RCA), and share performance updates using WMS, BigQuery, Excel and Google Sheets.',
    'Deliver soft-skills and behavioral training covering communication, teamwork, ownership and accountability.',
    'Develop dashboards and internal digital tools using JavaScript and AI-assisted workflows to reduce rework, cost, processing time and manpower requirements.'
  ]},
  { company: 'Noon.com • Dubai, UAE', title: 'Team Leader — Internal Audit & Training', date: '01/2022 – 03/2025', points: [
    'Supervised quality assurance and training activities across fulfilment operations.',
    'Assigned daily tasks, reviewed output and supported employees with process guidance and performance feedback.',
    'Managed customer-impacting escalations and followed up with relevant departments to ensure corrective actions were completed.',
    'Delivered training on SOP changes, process updates, quality standards and new system rollouts.',
    'Conducted 5S audits and coached team members on process adherence and workplace standards.',
    'Maintained root cause analysis for seller and customer complaints and reported recurring trends to management.',
    'Coordinated cross-functional meetings with Operations and Logistics teams.'
  ]},
  { company: 'Noon.com • Dubai, UAE', title: 'Core Colleague — Internal Auditor', date: '07/2020 – 01/2022', points: [
    'Conducted independent process audits across warehouse operations.',
    'Identified recurring operational issues, documented root causes and supported corrective actions with operational teams.',
    'Delivered training and awareness sessions based on audit findings and process updates.',
    'Monitored SOP and 5S compliance and maintained audit records, non-conformance reports and follow-up trackers.',
    'Promoted to Team Leader based on performance, operational knowledge and leadership capability.'
  ]},
  { company: 'Harjas Freight Inc. • India', title: 'Dispatcher', date: '11/2017 – 06/2019', points: [
    'Managed daily dispatch operations, route planning, vehicle scheduling and shipment follow-up.',
    'Coordinated with drivers, warehouse teams and customers to resolve delivery delays and operational issues.',
    'Handled billing, invoicing, attendance records, payroll inputs and employee incentive calculations.',
    'Maintained dispatch records and operational reports and supported daily workforce planning.'
  ]}
];

function Experience() {
  return <section id="experience" className="scroll-mt-8 px-5 py-24 sm:px-8 md:px-12">
    <SectionTitle eyebrow="Career journey" title="Experience" />
    <div className="space-y-5">
      {roles.map((role, i) => <FadeIn key={role.title} delay={i * .05} className="grid gap-5 rounded-3xl border border-white/10 bg-white/[.035] p-6 sm:p-8 md:grid-cols-[220px_1fr]">
        <div><p className="text-xs font-bold uppercase tracking-wider text-[#d7ff3f]">{role.date}</p><p className="mt-3 text-sm text-white/55">{role.company}</p></div>
        <div><h3 className="mb-5 text-xl font-bold leading-snug sm:text-2xl">{role.title}</h3><ul className="space-y-3">{role.points.map(point => <li key={point} className="flex gap-3 text-sm leading-relaxed text-white/65"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d7ff3f]" />{point}</li>)}</ul></div>
      </FadeIn>)}
    </div>
  </section>;
}

const awards = [
  ['06/2026', 'Leadership Excellence'],
  ['01/2025', 'Leadership Excellence'],
  ['02/2024', 'Game Changer'],
  ['11/2022', 'Yellow Friday Champion'],
  ['09/2022', 'Best QA'],
  ['03/2021', 'Best Fulfilment Performance'],
];
const skills = [
  'Warehouse & Fulfilment Operations','Inventory Control & Stock Discrepancy Investigation','Internal Audit & Quality Assurance','Root Cause Analysis (RCA)','Process Improvement & Operational Excellence','SOP & 5S Compliance','Team Leadership & Workforce Planning','KPI Reporting & Performance Management','Customer & Seller Complaint Resolution','Stakeholder Coordination','Training & Development','WMS','BigQuery','Advanced Excel','Google Sheets','JavaScript','Dashboard & Digital Tool Development','AI-Assisted Digital Tool Development','Data Analysis','PLC','AutoCAD (2D & 3D)','MEP Fundamentals','Technical Reporting'
];

function Credentials() {
  return <section id="credentials" className="scroll-mt-8 rounded-t-[36px] bg-[#f0f1e9] px-5 py-24 text-[#151710] sm:px-8 md:px-12">
    <SectionTitle eyebrow="Education, recognition & capabilities" title="Credentials" />
    <div className="grid gap-12 lg:grid-cols-2">
      <div>
        <h3 className="mb-6 flex items-center gap-3 text-2xl font-black uppercase"><GraduationCap /> Education</h3>
        <div className="space-y-4">
          <div className="rounded-3xl bg-white/70 p-6"><p className="text-xs font-bold text-[#778b27]">04/2015 – 11/2018 • Punjab, India</p><h4 className="mt-2 text-xl font-black">B.Tech — Electrical Engineering</h4><p className="mt-1 text-sm text-black/60">I.K. Gujral Punjab Technical University</p><p className="mt-4 text-sm leading-relaxed text-black/65">Final-year project: Design and Implementation of an Electrical Industry Siren System with Timer Integration.</p></div>
          <div className="rounded-3xl bg-white/70 p-6"><p className="text-xs font-bold text-[#778b27]">04/2013 – 03/2015 • Punjab, India</p><h4 className="mt-2 text-xl font-black">Diploma — Technical Electrical Engineering</h4><p className="mt-1 text-sm text-black/60">I.K. Gujral Punjab Technical University</p><p className="mt-4 text-sm leading-relaxed text-black/65">Focus: Electrical machines, power systems, circuit design and control systems.</p></div>
        </div>
      </div>
      <div>
        <h3 className="mb-6 flex items-center gap-3 text-2xl font-black uppercase"><Award /> Awards & Recognition</h3>
        <div className="grid gap-3 sm:grid-cols-2">{awards.map(([date, name]) => <div key={date + name} className="rounded-2xl bg-white/70 p-5"><p className="text-xs font-bold text-[#778b27]">{date}</p><p className="mt-2 font-bold">{name}</p></div>)}</div>
      </div>
    </div>
    <div className="mt-14">
      <h3 className="mb-6 flex items-center gap-3 text-2xl font-black uppercase"><ChartNoAxesCombined /> Core & Technical Skills</h3>
      <div className="flex flex-wrap gap-2">{skills.map(skill => <span key={skill} className="rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm text-black/75">{skill}</span>)}</div>
    </div>
    <div className="mt-14">
      <h3 className="mb-6 flex items-center gap-3 text-2xl font-black uppercase"><Languages /> Languages</h3>
      <div className="flex flex-wrap gap-3">{['English','Hindi','Punjabi'].map(lang => <span key={lang} className="rounded-2xl bg-[#151710] px-6 py-4 font-semibold text-white">{lang}</span>)}</div>
    </div>
  </section>;
}

function Contact() {
  return <section id="contact" className="scroll-mt-8 px-5 py-24 sm:px-8 md:px-12">
    <SectionTitle eyebrow="Start a conversation" title="Let's Connect" />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <a href={`mailto:${EMAIL}`} className="rounded-3xl border border-white/10 bg-white/[.04] p-6 transition-colors hover:border-[#d7ff3f]/60"><Mail className="mb-8 text-[#d7ff3f]"/><p className="text-xs uppercase tracking-widest text-white/45">Email</p><p className="mt-2 break-all font-semibold">{EMAIL}</p></a>
      <a href={`tel:${PHONE.replace(/ /g,'')}`} className="rounded-3xl border border-white/10 bg-white/[.04] p-6 transition-colors hover:border-[#d7ff3f]/60"><Phone className="mb-8 text-[#d7ff3f]"/><p className="text-xs uppercase tracking-widest text-white/45">Phone</p><p className="mt-2 font-semibold">{PHONE}</p></a>
      <div className="rounded-3xl border border-white/10 bg-white/[.04] p-6"><MapPin className="mb-8 text-[#d7ff3f]"/><p className="text-xs uppercase tracking-widest text-white/45">Location</p><p className="mt-2 font-semibold">Abu Dhabi, UAE</p></div>
      <div className="rounded-3xl border border-white/10 bg-white/[.04] p-6"><BriefcaseBusiness className="mb-8 text-[#d7ff3f]"/><p className="text-xs uppercase tracking-widest text-white/45">Nationality</p><p className="mt-2 font-semibold">Indian</p></div>
    </div>
    <div className="mt-10"><a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Professional enquiry')}`} className="inline-flex items-center gap-3 rounded-full bg-[#d7ff3f] px-7 py-4 font-bold uppercase tracking-wider text-[#10120b]">Send an Email <ArrowUpRight size={18}/></a></div>
  </section>;
}

export default function App() {
  return <MotionConfig reducedMotion="user"><main className="min-h-screen overflow-hidden bg-[#10120f] font-sans text-[#f4f5ef]">
    <Hero/><About/><Expertise/><Experience/><Credentials/><Contact/>
    <footer className="flex flex-col gap-3 border-t border-white/10 px-5 py-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-12"><span>© 2027 Honey Sandhu — Warehouse Specialist</span><a href="#top" className="uppercase tracking-widest hover:text-[#d7ff3f]">Back to top ↑</a></footer>
  </main></MotionConfig>;
}
