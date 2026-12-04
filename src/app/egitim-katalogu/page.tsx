import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, ChevronDown, ClipboardCheck, Languages, LayoutDashboard, Laptop, Mail, MessagesSquare, Phone, RefreshCw, UsersRound, type LucideIcon } from "lucide-react";
import { Corners } from "@/components/Corners";
import { FOUNDERS } from "@/data/courses";
import {
  CORPORATE, EXPERIENCE, JOURNEY, MARKET, PROGRAMS, SERIES, STAGES, TEAM, UPCOMING,
  stageOf, type Program, type Stage,
} from "@/data/catalog";

export const metadata: Metadata = {
  title: "Eğitim Kataloğu",
  description: "Yapay zekâ uygulamalarıyla zenginleştirilmiş, tamamı online ve sertifikalı kariyer yolculuğu eğitimleri: Temel, Uzmanlık, Yöneticilik ve Üst Yönetim programları.",
};

const ICONS: Record<(typeof EXPERIENCE)[number]["icon"], LucideIcon> = {
  home: Laptop,
  chat: MessagesSquare,
  badge: BadgeCheck,
  exam: ClipboardCheck,
  roles: UsersRound,
  lang: Languages,
  panel: LayoutDashboard,
  fresh: RefreshCw,
};

const stageVars = (s: Stage): CSSProperties => ({ ["--st" as string]: s.color, ["--st-ink" as string]: s.ink });

function Stats({ items }: { items: readonly string[] }) {
  return (
    <ul className="cat-stats">
      {items.map((t) => <li key={t} className="tag">{t}</li>)}
    </ul>
  );
}

function ProgramCard({ p }: { p: Program }) {
  const stage = stageOf(p.stage);
  return (
    <article id={p.slug} className="cat-prog" style={stageVars(stage)}>
      <div className="cat-prog-head">
        <div>
          <h3 className="cat-prog-title">
            {p.title}
            {p.subtitle && <span className="cat-prog-sub">{p.subtitle}</span>}
          </h3>
          <p className="cat-prog-lead">{p.summary}</p>
        </div>
        <div className="cat-prog-facts">
          <p className="cat-aud"><span>Kimler için</span>{p.audience}</p>
          <Stats items={p.stats} />
        </div>
      </div>
      <details className="cat-details">
        <summary>
          <span>Bölümler ve konular</span>
          <ChevronDown size={18} strokeWidth={1.75} aria-hidden className="cat-chev" />
        </summary>
        <ul className="cat-sections">
          {p.sections.map((s) => (
            <li key={s.title} className="cat-section">
              <div className="cat-section-top">
                <h4>{s.title}</h4>
                <span className="cat-size">{s.size}</span>
              </div>
              <ul>{s.topics.map((t) => <li key={t}>{t}</li>)}</ul>
            </li>
          ))}
        </ul>
      </details>
      {p.note && <p className="cat-note">{p.note}</p>}
    </article>
  );
}

function SeriesCard() {
  const stage = stageOf(SERIES.stage);
  return (
    <article id={SERIES.slug} className="cat-prog" style={stageVars(stage)}>
      <div className="cat-prog-head">
        <div>
          <h3 className="cat-prog-title">
            {SERIES.title}
            <span className="cat-prog-sub">{SERIES.subtitle}</span>
          </h3>
          <p className="cat-prog-lead">{SERIES.summary}</p>
        </div>
        <div className="cat-prog-facts">
          <p className="cat-aud"><span>Kimler için</span>{SERIES.audience}</p>
          <Stats items={SERIES.stats} />
        </div>
      </div>
      <ol className="cat-parts">
        {SERIES.parts.map((part, i) => (
          <li key={part.title}>
            <span aria-hidden className="cat-part-n">{i + 1}</span>
            <div>
              <strong>{part.title}</strong>
              <span>{part.text}</span>
            </div>
          </li>
        ))}
      </ol>
      <ul className="cat-domains">
        {SERIES.domains.map((d) => (
          <li key={d.name}>
            <span className="cat-domain-pre">AI Çağında</span>
            <h4>{d.name}</h4>
            <p>{d.text}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function CatalogPage() {
  return (
    <main className="cat">
      {/* HERO — kariyer merdiveni */}
      <section className="cat-hero">
        <div aria-hidden data-fx="1" data-py="0.3" data-rot="0.05" data-br="45" className="cat-hero-diamond" />
        <div className="wrap cat-hero-inner">
          <h1 data-reveal="1" className="cat-h1">Eğitim kataloğu</h1>
          <p data-reveal="1" data-delay="120" className="cat-hero-lead">
            Yapay zekâ uygulamalarıyla zenginleştirilmiş, tamamı online ve sertifikalı kariyer yolculuğu eğitimleri
          </p>
          <p data-reveal="1" data-delay="200" className="cat-hero-sub">
            Her çalışan yolculuğa kendi adımından başlar. Programlar bağımsız alınabildiği gibi birbirinin devamı olarak da ilerler.
          </p>

          <ol className="cat-stairs" aria-label="Profect ile kariyer yolculuğu">
            {STAGES.map((s) => (
              <li key={s.key} className="cat-step" style={{ ...stageVars(s), ["--lift" as string]: `${(s.step - 1) * 44}px`, ["--i" as string]: s.step - 1 }}>
                <div className="cat-step-bar">Adım {s.step}</div>
                <div className="cat-step-body">
                  <h2>{s.name}</h2>
                  <p className="cat-step-aud">{s.audience}</p>
                  <ul>
                    {JOURNEY[s.key].map((j) => (
                      <li key={j.href}><a href={j.href}>{j.label}</a></li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PROGRAMLAR — adım adım */}
      {STAGES.map((s) => {
        const programs = PROGRAMS.filter((p) => p.stage === s.key);
        const hasSeries = SERIES.stage === s.key;
        return (
          <section key={s.key} id={`adim-${s.step}`} className="wrap cat-stage anchor" style={stageVars(s)} aria-labelledby={`adim-${s.step}-baslik`}>
            <header data-reveal="1" className="cat-stage-head">
              <span aria-hidden className="cat-stage-n">{s.step}</span>
              <div>
                <h2 id={`adim-${s.step}-baslik`} className="h-section">{s.name}</h2>
                <p>{s.audience}</p>
              </div>
            </header>
            <div className="cat-prog-list">
              {programs.map((p) => <ProgramCard key={p.slug} p={p} />)}
              {hasSeries && <SeriesCard />}
            </div>
          </section>
        );
      })}

      {/* SIRADAKİ EĞİTİMLER */}
      <section className="wrap cat-block" aria-labelledby="siradaki">
        <div data-reveal="1" className="cat-block-head">
          <h2 id="siradaki" className="h-section">Sıradaki eğitimler</h2>
          <p>Yol haritamızdaki yeni programlar. Kariyer yolculuğunun dört adımını tamamlayan, hazırlık aşamasındaki programlar.</p>
        </div>
        <ul className="cat-upcoming">
          {UPCOMING.map((u) => {
            const s = stageOf(u.stage);
            return (
              <li key={u.title} style={stageVars(s)}>
                <span className="cat-chip">Adım {s.step} · {s.name}</span>
                <h3>{u.title}</h3>
                <p>{u.text}</p>
              </li>
            );
          })}
        </ul>
        <p className="cat-foot">Yayın sırası ve kapsam, kurumların ihtiyaçlarına göre netleşir.</p>
      </section>

      {/* PROFECT DENEYİMİ */}
      <section className="cat-band" aria-labelledby="deneyim">
        <div className="wrap cat-block">
          <div data-reveal="1" className="cat-block-head">
            <h2 id="deneyim" className="h-section">Profect deneyimi</h2>
            <p>Her eğitimle birlikte gelen hizmetler</p>
          </div>
          <ul className="cat-exp">
            {EXPERIENCE.map((e) => {
              const Icon = ICONS[e.icon];
              return (
                <li key={e.title}>
                  <Icon size={28} strokeWidth={1.5} aria-hidden color="var(--color-accent)" />
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* PAZARDAKİ PROBLEMLER */}
      <section className="wrap cat-block" aria-labelledby="pazar">
        <div data-reveal="1" className="cat-block-head">
          <h2 id="pazar" className="h-section">Pazardaki problemler</h2>
          <p>{MARKET.lead}</p>
        </div>
        <div className="cat-market">
          <div>
            <h3>{MARKET.problemsTitle}</h3>
            <ul>{MARKET.problems.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div>
            <h3>{MARKET.needsTitle}</h3>
            <ul>{MARKET.needs.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* BİZ KİMİZ */}
      <section className="wrap cat-block" aria-labelledby="biz" style={{ paddingTop: 0 }}>
        <div data-reveal="1" className="cat-block-head">
          <h2 id="biz" className="h-section">Biz kimiz?</h2>
        </div>
        <div className="cat-team">
          {TEAM.map((m) => {
            const f = FOUNDERS.find((x) => x.n === m.n);
            return (
              <div key={m.n} className="cat-member">
                {f && (
                  <div className="blueprint cat-member-photo">
                    <Corners />
                    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                      <Image src={f.photo} alt={m.name} fill sizes="160px" style={{ objectFit: "cover" }} />
                    </div>
                  </div>
                )}
                <div>
                  <h3>{m.name}</h3>
                  <p className="cat-member-role">{m.role}</p>
                  <ul>{m.points.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* KURUMSAL */}
      <section id="kurumsal" className="cat-corp anchor" aria-labelledby="kurumsal-baslik">
        <div className="wrap cat-corp-inner">
          <div data-reveal="1">
            <h2 id="kurumsal-baslik" className="cat-corp-title">{CORPORATE.title}</h2>
            <p className="cat-corp-lead">{CORPORATE.lead}</p>
          </div>
          <ol className="cat-corp-steps">
            {CORPORATE.steps.map((s, i) => (
              <li key={s.title}>
                <span aria-hidden>{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="cat-contacts">
            {CORPORATE.contacts.map((c) => (
              <div key={c.name}>
                <strong>{c.name}</strong>
                <a href={`mailto:${c.email}`}><Mail size={16} strokeWidth={1.5} aria-hidden />{c.email}</a>
                <a href={`tel:${c.tel}`}><Phone size={16} strokeWidth={1.5} aria-hidden />{c.phone}</a>
              </div>
            ))}
          </div>
          <div>
            <Link href="/kurslar" className="btn btn-primary blueprint cta-solid">
              <Corners />
              Tüm eğitimleri incele
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
