// About, on the redesign's ground. Recruiters for each of her three job tracks read it (frontend,
// lifecycle marketing, customer success and support), so each track gets the same space and the
// same kind of proof, near the top (her call, 2026-12-02). Each block answers what that recruiter
// checks first: the scope of the work in their words, numbers, the tools they filter on, and a link
// to proof. Every number has a record behind it: the live sites, the build records, her confirmed
// work history and CVs.
// Order: who she is (the line, the bio, the portrait), what she does (the three tracks, each with
// its proof), her work history (the page's one signature: her nine roles, newest first, drawn in
// the portfolio's three lanes, Build, Run and Fix, with the role being read lit as you scroll),
// what she gives back (teaching), how she works, the way on. The copy follows SX1, plain language.
// Every section renders complete on the server; AboutMotion adds the reveals and the lit lanes.

import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ROLES, span, type Role } from '../../../lib/directions/about'
import { caseStudySlugs, getCaseStudy } from '../../../lib/case-studies'
import { LENS_WORDS } from '../../../lib/directions/portfolio'
import type { Layer } from '../../../lib/directions/triage'
import { SITE } from '../../../lib/site'
import Lines from '../shared/Lines'
import Recording from '../shared/Recording'
import theme from '../home/theme.module.css'
import AboutMotion from './AboutMotion'
import s from './about.module.css'
import Arrow from '../shared/Arrow'

const LANES: Layer[] = [1, 2, 3]
const START = 2019

// Counted from the case studies, so the number moves when a site is added or comes down
const LIVE_SITES = caseStudySlugs().filter((slug) => getCaseStudy(slug)?.liveUrl).length

// One block per job track, in the headline's order, each built the same way
const TRACKS: { lane: Layer; name: string; line: string; proof: [string, string][]; tools: string; href: string; cta: string }[] = [
  {
    lane: 1,
    name: 'Frontend development',
    line: 'I turn Figma designs into websites and web apps in React, Next.js and TypeScript. After launch, I keep them fast and easy to find in search.',
    proof: [
      ['60%', 'more visitors from Google search after my technical SEO fixes at Command Space. One client site reached Google’s top 3 for its main searches.'],
      [String(LIVE_SITES), 'live websites in my portfolio that you can open today'],
      ['GHS 9,350', 'in paid consultations through Finest Dietitian’s new booking site in its first six weeks. There were five, and the first came three days after launch.'],
    ],
    tools: 'Tools include React, Next.js, TypeScript, JavaScript, Tailwind CSS, Figma, WordPress, WooCommerce, Payload CMS, PostgreSQL, Supabase and Git.',
    href: '/portfolio/finest-dietitian',
    cta: 'See how I built Finest Dietitian’s site',
  },
  {
    lane: 2,
    name: 'Lifecycle marketing',
    line: 'I plan every stage of a client’s customer journey: sign-up, onboarding, follow-up, win-back and long-term nurture. Then I automate each one by email and WhatsApp, and track what it earns.',
    proof: [
      ['1,695 emails', 'sent to 194 people across one client’s 39-stage customer journey, and not one by hand.'],
      ['GHS 67,400', 'in payments for one training cohort, through five channels. Every payment matched the right customer. 70% came in outside business hours, and none were missed.'],
      ['GHS 2,500', 'from one email. Someone booked a strategy session straight from a follow-up sent after an event.'],
    ],
    tools: 'Tools include Orella, a CRM I built, with Resend for email and the WhatsApp Cloud API for WhatsApp. I also use ActiveCampaign, Make.com and Paystack.',
    href: '/portfolio/gwen-addo',
    cta: 'See Gwen Addo’s customer journey',
  },
  {
    lane: 3,
    name: 'Customer success and support',
    line: 'I solve customers’ technical problems, onboard new customers and manage their accounts. At Zera, I’m the one every client comes to when something breaks.',
    proof: [
      ['90%', 'customer satisfaction across my accounts for 14 months, as Customer Success Manager at BLUETOWN'],
      ['15%', 'fewer policy cancellations at miLife Insurance, because I reached out early to review policies with customers'],
      ['98%', 'accuracy on claims, questions and withdrawals at miLife Insurance'],
    ],
    tools: 'Tools include Microsoft Dynamics, Business Central, ticketing systems, ProctorU, Meazure Learning, Google Workspace and Microsoft Office.',
    href: '#about-career',
    cta: 'See my work history',
  },
]

// Build, run, support, then fix what breaks: every track has at least one
const PRINCIPLES = [
  {
    title: 'I take a site from design to launch',
    body: 'Then I keep it running. The client talks to me the whole way through, from the first design to the fixes after launch.',
  },
  {
    title: 'Every stage gets its own message',
    body: 'Someone who signed up yesterday needs a different message from someone who stopped coming a year ago. So each stage gets its own timing and its own words.',
  },
  {
    title: 'I plan around what customers ask',
    body: 'I’ve worked four support and success jobs, so I know what customers ask. I plan each message around their questions before I open any tool.',
  },
  {
    title: 'When something breaks, I find out why',
    body: 'I once found 11 customers who weren’t getting their after-purchase emails. I traced why, fixed it so it can’t happen again, and caught them all up before the client knew.',
  },
]

// Months since January 2019, so every role can be placed on one axis that ends this month
const index = ([y, m]: [number, number]) => (y - START) * 12 + (m - 1)

export default function AboutPage() {
  // Rendered on the server: the axis ends on the month the page was built
  const today = new Date()
  const now: [number, number] = [today.getFullYear(), today.getMonth() + 1]
  const total = index(now) + 1
  const pct = (i: number) => `${((i / total) * 100).toFixed(3)}%`
  const years = Array.from({ length: now[0] - START + 1 }, (_, k) => START + k)
  const bar = (r: Role) => ({ left: pct(index(r.from)), width: pct(index(r.to ?? now) - index(r.from) + 1) })

  return (
    <article className={s.page} data-about="">
      {/* ---------- Who she is ---------- */}
      <header className={s.open}>
        <div className={s.openWords}>
          <p className={s.kicker}>About</p>
          <Lines as="h1" className={s.title} lines={['I build websites, run', 'the customer lifecycle', 'and solve customers’', 'problems so they stay.']} />
          <p className={s.bio}>I’m Jacqueline Amoako, and I work remotely from Accra, Ghana (GMT). At Zera, I lead lifecycle marketing and CRM automation. I also build the websites and tools clients use, and I’m their contact for anything technical.</p>
          <p className={s.reach}>
            <a href={`mailto:${SITE.email}`} className={s.u}>{SITE.email}<Arrow /></a>
            <a href={SITE.sameAs[0]} target="_blank" rel="noopener noreferrer" className={s.u}>LinkedIn<Arrow out /></a>
          </p>
        </div>
        {/* The portrait in two layers, so she can come through the screen (AboutMotion): the office
            behind her, inside a window, and her, cut out. At rest they are the photo. */}
        <figure className={s.portrait} data-portrait="">
          <div className={s.window} data-window="">
            <Image className={s.plate} data-plate="" src="/images/about/portrait-plate.jpg" alt="" width={1500} height={2000} sizes="(min-width: 761px) 38vw, 92vw" priority />
          </div>
          <div className={s.stage}>
            <Image data-subject="" src="/images/about/portrait-subject.webp" alt="Jacqueline Amoako" width={1500} height={2000} sizes="(min-width: 761px) 38vw, 92vw" priority fetchPriority="high" />
          </div>
        </figure>
      </header>

      {/* ---------- What she does: the three tracks, equal ---------- */}
      <section className={s.section} aria-labelledby="about-what">
        <header className={s.chapter}>
          <p className={s.chapterPart}><span className={s.chapterN}>01</span>What I do</p>
          <h2 id="about-what" className={s.statement}>I do three kinds of work, and each one has numbers behind it.</h2>
        </header>
        {/* role="list" keeps list meaning in Safari, which drops it from lists without bullets */}
        <ul className={s.tracks} role="list">
          {TRACKS.map((t) => (
            <li key={t.name} className={s.trackCard}>
              <p className={s.trackLane}>{LENS_WORDS[t.lane]}</p>
              <h3 className={s.trackName}>{t.name}</h3>
              <p className={s.trackLine}>{t.line}</p>
              <ul className={s.proof} role="list">
                {t.proof.map(([value, label]) => (
                  <li key={label}><span className={s.proofValue}>{value}</span>{label}</li>
                ))}
              </ul>
              <p className={s.tools}>{t.tools}</p>
              {t.href.startsWith('#')
                ? <a href={t.href} className={s.u} data-jump="">{t.cta}<Arrow /></a>
                : <Link href={t.href} className={s.u}>{t.cta}<Arrow /></Link>}
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Work history, newest first (the signature) ---------- */}
      <section className={s.section} aria-labelledby="about-career">
        <header className={s.chapter}>
          <p className={s.chapterPart}><span className={s.chapterN}>02</span>Work history</p>
          <h2 id="about-career" className={s.statement} tabIndex={-1}>I’ve had nine roles since 2019. The newest comes first.</h2>
        </header>

        <div className={s.career} data-career="">
          {/* The lanes repeat the list beside them as a picture, so screen readers get the list only */}
          <div className={s.chartWrap} aria-hidden="true">
            <div className={s.chart} data-chart="">
              {LANES.map((l) => (
                <div key={l} className={s.lane}>
                  <span className={s.laneName}>{LENS_WORDS[l]}</span>
                  <span className={s.track}>
                    {ROLES.map((r, i) => r.lanes.includes(l) && (
                      <span key={r.org} className={s.bar} data-bar={i} style={bar(r) as CSSProperties} />
                    ))}
                  </span>
                </div>
              ))}
              <div className={s.axis}>
                <span className={s.laneName} />
                <span className={s.ticks}>
                  {years.map((y) => (
                    <span key={y} className={s.tick} style={{ left: pct(index([y, 1])) }}>{y === now[0] ? `${y}` : `’${String(y).slice(2)}`}</span>
                  ))}
                  <span className={s.cursor} data-cursor="" />
                </span>
              </div>
              <p className={s.chartNow} data-now="">{ROLES[0].org}</p>
            </div>
          </div>

          <ol className={s.roles}>
            {ROLES.map((r, i) => (
              <li
                key={r.org}
                className={r.line ? s.role : `${s.role} ${s.roleShort}`}
                data-role={i}
                data-at={pct(index(r.from))}
              >
                <p className={s.when}>{span(r)}</p>
                <h3 className={s.org}>{r.org}</h3>
                <p className={s.titleLine}>{r.title}{r.kind && <span> · {r.kind}</span>}</p>
                {r.line && <p className={s.line}>{r.line}</p>}
                <p className={s.marks}>
                  <span className={theme.sr}>Lane: </span>
                  {LANES.map((l) => {
                    const lit = r.lanes.includes(l)
                    return lit ? <span key={l} data-lit="">{LENS_WORDS[l]}</span> : <span key={l} data-mark={LENS_WORDS[l]} />
                  })}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Teaching ---------- */}
      <section className={`${s.section} ${s.teach}`} data-tone="ink" aria-labelledby="about-teach">
        <header className={`${s.chapter} ${s.teachHead}`}>
          <div>
            <p className={s.chapterPart}><span className={s.chapterN}>03</span>Teaching</p>
            <h2 id="about-teach" className={s.statement}>I was the only female developer teaching on Digitalize for Jobs.</h2>
          </div>
          <p className={s.teachText}>GIZ and the Ghana Enterprise Agency ran the programme. I trained more than 100 women who run businesses across Ghana, in websites, social media and other digital skills.</p>
        </header>
        <div className={s.d4j}>
          <figure className={s.d4jWide} data-clip="">
            <Image src="/images/img-carousel-9.jpg" alt="Jacqueline with women entrepreneurs and the organisers of the training programme" width={3213} height={2285} sizes="(min-width: 761px) 52vw, 92vw" />
          </figure>
          <figure className={s.d4jTall} data-clip="">
            <Image src="/images/img-carousel-7.jpg" alt="Jacqueline teaching a training session, a website on the projector behind her" width={3024} height={4032} sizes="(min-width: 761px) 28vw, 92vw" />
          </figure>
        </div>
        <div className={s.gc}>
          <figure className={s.gcVideo}>
            <Recording
              name="girlcode-teaching"
              width={1280}
              height={720}
              label="Jacqueline helping students at their laptops during a Girl Code Africa class"
              sizes="(min-width: 761px) 52vw, 92vw"
            />
          </figure>
          <div className={s.gcWords}>
            <h3 className={s.gcName}>Girl Code Africa</h3>
            <p className={s.teachText}>I mentor girls learning to code, in classes like this one.</p>
          </div>
        </div>
      </section>

      {/* ---------- How I work ---------- */}
      <section className={`${s.section} ${s.howSection}`} aria-labelledby="about-how">
        <header className={s.chapter}>
          <p className={s.chapterPart}><span className={s.chapterN}>04</span>How I work</p>
          <h2 id="about-how" className={s.statement}>I do four things on every project.</h2>
        </header>
        <ol className={s.how}>
          {PRINCIPLES.map((p, i) => (
            <li key={p.title}>
              <span className={s.howN}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className={s.howTitle}>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- The way on ---------- */}
      <nav className={s.next} aria-label="See the work">
        <p className={s.kicker}>See the work</p>
        <Link href="/portfolio" className={s.nextName}>
          <span className={s.nowrap}>Portfolio<Arrow /></span>
        </Link>
      </nav>

      <AboutMotion />
    </article>
  )
}
