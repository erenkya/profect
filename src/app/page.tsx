import Link from "next/link";
import { ArrowRight, Award, BookOpen } from "lucide-react";
import { Corners } from "@/components/Corners";
import { HeroSlides } from "@/components/HeroSlides";
import { CourseCard } from "@/components/CourseCard";
import { DEMO_CERT, FOUNDERS, STEPS, BLUE, PURP, courseColor, courseDelay } from "@/data/courses";
import { getCurrentUser } from "@/lib/auth";
import { isActiveMember } from "@/lib/company";
import { listAccessibleCourseIds, listPublishedCourses } from "@/lib/lms";
import Image from "next/image";
import { HomePosts } from "@/components/posts/HomePosts";
import { listPublishedPosts, type PostListItem } from "@/lib/posts";
import { ProgramCard } from "@/components/ProgramCard";
import { StageStrip } from "@/components/home/StageStrip";
import { AgendaGrid } from "@/components/home/AgendaGrid";
import { ReferenceStrip } from "@/components/home/ReferenceStrip";
import { quoteFor } from "@/data/journey";
import { ExpertMeetings } from "@/components/meetings/ExpertMeetings";
import { getProgramOffer, listPublishedPrograms, type ProgramOffer } from "@/lib/programs";

// Blog/haber bölümü ana sayfayı düşürmesin: okunamazsa bölüm gösterilmez.
async function latestPosts(type: "blog" | "news", limit: number): Promise<PostListItem[]> {
  try {
    return await listPublishedPosts(type, { limit });
  } catch (err) {
    console.error(`[HomePage] ${type} yazıları okunamadı`, err);
    return [];
  }
}

// Program bölümü de ana sayfayı düşürmesin: okunamazsa bölüm gösterilmez.
// Girişliyse fiyatlar kişiye özel (sahip olunan kurslar düşülür).
async function featuredPrograms(userId: number | null, limit: number): Promise<ProgramOffer[]> {
  try {
    const programs = (await listPublishedPrograms()).slice(0, limit);
    const offers = await Promise.all(programs.map((p) => getProgramOffer(p.slug, userId)));
    return offers.filter((o) => o !== null);
  } catch (err) {
    console.error("[HomePage] programlar okunamadı", err);
    return [];
  }
}

export default async function HomePage() {
  const published = await listPublishedCourses();
  const courses = published.slice(0, 6);
  const [blog, news] = await Promise.all([latestPosts("blog", 3), latestPosts("news", 4)]);
  const user = await getCurrentUser();
  const programs = await featuredPrograms(user?.id ?? null, 3);
  const owned = user ? await listAccessibleCourseIds(user.id) : new Set<number>();
  const companyMember = user ? await isActiveMember(user.id) : false;
  const titles = published.map((c) => c.title);
  const demoCourse = titles[0] ?? "Profect Kursu"; // hero kartı gerçek bir kurs adı gösterir
  const marquee = [...titles, ...titles].map((t, i) => ({ t, c: i % 2 ? PURP : BLUE }));

  return (
    <>
      <main>
        {/* HERO */}
        <section style={{ position: "relative", overflow: "hidden", borderBottom: "1px solid var(--color-divider)" }}>
          <div
            className="wrap"
            style={{
              position: "relative",
              paddingBlock: "clamp(56px,9vw,120px) clamp(64px,8vw,110px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,460px),1fr))",
              gap: 48,
              alignItems: "center",
            }}
          >
            <div>
              <div data-reveal="1" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
                <span className="diamond brand-diamond" style={{ width: 10, height: 10 }} />
                <span style={{ fontSize: 12, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--color-accent-700)", fontWeight: 600 }}>
                  Perfect Your Profession.
                </span>
              </div>
              <h1 style={{ fontSize: "clamp(40px,5.6vw,84px)", lineHeight: 0.98, letterSpacing: "-.02em", margin: "0 0 28px", fontWeight: 700 }}>
                <span data-reveal="1" data-delay="0" style={{ display: "inline-block" }}>Mesleğiniz değişiyor.</span><br />
                <span data-reveal="1" data-delay="180" style={{ display: "inline-block", color: "var(--color-accent)" }}>Siz ne kadar hazırsınız?</span>
              </h1>
              <p data-reveal="1" data-delay="360" style={{ fontSize: 19, lineHeight: 1.55, maxWidth: 500, color: "color-mix(in srgb,var(--color-text) 78%,transparent)", textWrap: "pretty", marginBottom: 36 }}>
                Gerçek iş deneyimiyle geliştirilmiş eğitimler. Güncel bilgi. Uygulanabilir modeller. Yeni nesil öğrenme.
              </p>
              <div data-reveal="1" data-delay="480" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <Link href="/kurslar" className="btn btn-primary blueprint" style={{ fontSize: 18, padding: "14px 26px" }}>
                  <Corners />
                  Keşfetmeye Başla
                  <ArrowRight size={18} strokeWidth={1.5} />
                </Link>
                <a href="#nasil" className="btn btn-secondary" style={{ fontSize: 18, padding: "14px 26px" }}>Nasıl çalışır?</a>
              </div>
              <StageStrip />
            </div>

            {/* hero composition */}
            <div aria-hidden style={{ position: "relative", height: "clamp(460px,48vw,580px)" }}>
              <div data-fx="1" data-py="0.12" data-rot="0.04" data-br="45" style={{ position: "absolute", left: "50%", top: "50%", width: 340, height: 340, margin: "-170px 0 0 -170px", border: "1px solid var(--color-accent-300)", transform: "rotate(45deg)" }} />
              <div data-fx="1" data-py="0.22" data-rot="-0.06" data-br="45" style={{ position: "absolute", left: "50%", top: "50%", width: 240, height: 240, margin: "-120px 0 0 -120px", border: "1px dashed var(--color-accent-2-300)", transform: "rotate(45deg)" }} />
              <div data-fx="1" data-py="0.4" data-fl="10" data-br="45" className="brand-diamond" style={{ position: "absolute", left: "calc(50% - 30px)", top: "calc(50% - 30px)", width: 60, height: 60, transform: "rotate(45deg)" }} />

              <div style={{ position: "absolute", left: "clamp(-96px,-7vw,-20px)", top: 0, bottom: 0, width: "min(340px,72%)", display: "flex", alignItems: "center" }}>
                <div data-fx="1" data-py="0.1" data-fl="6" data-ph="1" style={{ width: "100%" }}>
                  <HeroSlides />
                </div>
              </div>

              <div data-fx="1" data-py="-0.18" data-fl="8" data-ph="0" style={{ position: "absolute", left: 0, top: "6%", width: "min(300px,70%)" }}>
                <div className="card blueprint elev-md" style={{ background: "#ffffff", padding: 18, gap: 10 }}>
                  <Corners />
                  <div className="card-kicker" style={{ fontSize: 11 }}>Yol haritan · Modül 3 / 6</div>
                  <div className="card-title" style={{ fontSize: 20 }}>{demoCourse}</div>
                  <div style={{ height: 6, background: "var(--color-accent-100)", position: "relative" }}>
                    <div style={{ position: "absolute", inset: "0 36% 0 0", background: "var(--color-accent)" }} />
                  </div>
                  <div className="card-meta" style={{ fontSize: 12, justifyContent: "space-between" }}>
                    <span>%64 tamamlandı</span><span>Sıradaki: Modül 4</span>
                  </div>
                </div>
              </div>

              <div data-fx="1" data-py="0.3" data-fl="9" data-ph="2" style={{ position: "absolute", right: 0, top: "38%", width: "min(260px,62%)" }}>
                <div className="card blueprint elev-md" style={{ background: "#ffffff", padding: 18, gap: 8 }}>
                  <Corners />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div className="card-kicker" style={{ fontSize: 11, color: "var(--color-accent-2)" }}>Yetkinlik değerlendirmesi</div>
                    <span className="tag tag-accent">Geçti</span>
                  </div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: 54, lineHeight: 1, fontWeight: 700, color: "var(--color-accent-2)" }}>%95</div>
                  <div className="card-meta" style={{ fontSize: 12 }}>38 / 40 doğru · 52 dk</div>
                </div>
              </div>

              <div data-fx="1" data-py="-0.08" data-fl="7" data-ph="4" style={{ position: "absolute", left: "8%", bottom: "2%", width: "min(290px,68%)" }}>
                <div className="card blueprint elev-md" style={{ background: "#ffffff", padding: "16px 18px", flexDirection: "row", alignItems: "center", gap: 14 }}>
                  <Corners />
                  <Award size={34} strokeWidth={1.5} color="#4a2a9e" />
                  <div>
                    <div style={{ fontFamily: "var(--font-heading)", fontSize: 18, fontWeight: 600 }}>Sertifikan hazır · yolculuğunun kanıtı</div>
                    <div style={{ fontSize: 12, color: "var(--muted-55)" }}>{DEMO_CERT.number} · Örnek</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <AgendaGrid />

        {/* FOUNDERS — iki yanda büyük fotoğraf, ortada metin */}
        <section className="wrap section-pad" style={{ paddingBottom: "clamp(56px,8vw,120px)" }}>
          <div className="founders-stage">
            {FOUNDERS.map((f, i) => (
              <div key={f.n} data-reveal="1" data-delay={i * 150} className={`founder-photo founder-photo-${i}`}>
                <div className="blueprint" style={{ aspectRatio: "4/5", overflow: "visible" }}>
                  <Corners />
                  <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                    <Image src={f.photo} alt={f.name} fill sizes="(max-width: 900px) 50vw, 30vw" style={{ objectFit: "cover" }} priority={false} />
                  </div>
                  <span aria-hidden style={{ position: "absolute", left: 14, bottom: 12, fontFamily: "var(--font-heading)", fontSize: 44, lineHeight: 1, fontWeight: 700, color: "#ffffff", textShadow: "0 1px 12px rgba(23,20,43,.45)" }}>{f.n}</span>
                </div>
              </div>
            ))}

            <div data-reveal="1" data-delay="100" className="founders-copy">
              <div className="eyebrow">Gerçek deneyim. Gerçek sonuçlar.</div>
              <h2 className="h-section" style={{ margin: "0 auto 16px", maxWidth: 560 }}>Learn from people who’ve actually done it.</h2>
              <p style={{ margin: "0 auto 40px", maxWidth: 420, fontSize: 16, lineHeight: 1.6, color: "var(--muted-72)" }}>
                Teori değil. Gerçek kararlar. Gerçek problemler. Gerçek deneyim.
              </p>
              <div style={{ display: "grid", gap: 36 }}>
                {FOUNDERS.map((f) => (
                  <div key={f.n}>
                    <h3 style={{ fontSize: 34, textTransform: "uppercase", marginBottom: 10 }}>{f.name}</h3>
                    <p style={{ fontSize: 15, color: "var(--muted-72)", textWrap: "pretty", maxWidth: 440, margin: "0 auto 10px" }}>{f.short}</p>
                    {quoteFor(f.n) && <p style={{ fontSize: 15, color: "var(--color-text)", textWrap: "pretty", maxWidth: 440, margin: "0 auto 10px" }}>“{quoteFor(f.n)}”</p>}
                    <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ fontSize: 15 }} aria-label={`${f.name} LinkedIn profili`}>LinkedIn →</a>
                  </div>
                ))}
              </div>
              <Link href="/hakkimizda" className="btn btn-secondary" style={{ fontSize: 16, padding: "11px 20px", marginTop: 36 }}>Hikâyeyi oku</Link>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        {marquee.length > 0 && <section aria-hidden style={{ overflow: "hidden", borderBottom: "1px solid var(--color-divider)", padding: "18px 0", background: "#ffffff" }}>
          <div data-marquee="1" style={{ display: "flex", width: "max-content", gap: 40, alignItems: "center", fontFamily: "var(--font-heading)", fontSize: 22, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--color-accent-800)" }}>
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center", gap: 40, whiteSpace: "nowrap" }}>
                {m.t}
                <span className="diamond" style={{ width: 8, height: 8, background: m.c }} />
              </span>
            ))}
          </div>
        </section>}

        {/* HOW IT WORKS */}
        <section id="nasil" className="wrap section-pad anchor">
          <div data-reveal="1" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 64 }}>
            <div>
              <div className="eyebrow">01 — Nasıl çalışır</div>
              <h2 className="h-section" style={{ maxWidth: 720 }}>Bilgiden etkiye üç adım</h2>
            </div>
            <p style={{ maxWidth: 380, margin: 0, fontSize: 16, color: "color-mix(in srgb,var(--color-text) 70%,transparent)", textWrap: "pretty" }}>
              Her eğitim aynı yapıyı izler: bilgi, karar ve etki. Ne öğrendiğini bilirsin, kanıtlayabilirsin.
            </p>
          </div>
          <div style={{ position: "relative" }}>
            <svg aria-hidden viewBox="0 0 1000 20" preserveAspectRatio="none" style={{ position: "absolute", left: 0, right: 0, top: 0, width: "100%", height: 20, overflow: "visible" }}>
              <defs>
                <linearGradient id="steps-line" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor={BLUE} />
                  <stop offset="1" stopColor={PURP} />
                </linearGradient>
              </defs>
              <path data-draw="1" d="M0 10 H1000" pathLength="1" fill="none" stroke="url(#steps-line)" strokeWidth="2" strokeDasharray="1" strokeDashoffset="0" vectorEffect="non-scaling-stroke" />
            </svg>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", gap: 32 }}>
              {STEPS.map((s) => (
                <div key={s.n} data-reveal="1" data-delay={s.delay} style={{ paddingTop: 44, position: "relative" }}>
                  <span className="diamond" style={{ position: "absolute", top: 3, left: 0, width: 14, height: 14, background: s.color }} />
                  <div style={{ height: "100%", padding: "26px 26px 28px", background: `color-mix(in srgb, ${s.color} 9%, #ffffff)`, border: `1px solid color-mix(in srgb, ${s.color} 28%, transparent)`, borderTop: `4px solid ${s.color}` }}>
                    <div style={{ fontFamily: "var(--font-heading)", fontSize: 88, lineHeight: 0.85, fontWeight: 700, color: s.color, marginBottom: 18 }}>{s.n}</div>
                    <h3 style={{ fontSize: 30, textTransform: "uppercase", marginBottom: 12, color: `color-mix(in srgb, ${s.color} 55%, var(--color-text))` }}>{s.title}</h3>
                    <p style={{ fontSize: 16, color: "color-mix(in srgb,var(--color-text) 72%,transparent)", textWrap: "pretty", marginBottom: 18 }}>{s.body}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {s.tags.map((t) => <span key={t} className="tag" style={{ fontSize: 12, background: `color-mix(in srgb, ${s.color} 16%, #ffffff)`, color: `color-mix(in srgb, ${s.color} 80%, #000000)`, border: "none" }}>{t}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ReferenceStrip />

        {/* FEATURED COURSES */}
        <section className="wrap section-pad">
          <div data-reveal="1" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 56 }}>
            <div>
              <div className="eyebrow">02 — Öne çıkan eğitimler</div>
              <h2 className="h-section">Yolculuğuna değer katan eğitimler</h2>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/egitim-katalogu" className="btn btn-primary blueprint" style={{ fontSize: 16, padding: "11px 20px" }}>
                <Corners />
                <BookOpen size={16} strokeWidth={1.5} />
                Eğitim kataloğu
              </Link>
              <Link href="/kurslar" className="btn btn-secondary" style={{ fontSize: 16, padding: "11px 20px" }}>
                Tüm eğitimler
                <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
          <div className="course-grid">
            {courses.map((c, i) => <CourseCard key={c.id} course={c} color={courseColor(i)} delay={courseDelay(i)} loggedIn={!!user} hasAccess={owned.has(c.id)} companyMember={companyMember} />)}
          </div>
        </section>

        {/* PROGRAMS */}
        {programs.length > 0 && (
          <section className="wrap section-pad" style={{ paddingTop: 0 }}>
            <div data-reveal="1" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 56 }}>
              <div>
                <div className="eyebrow">03 — Uzmanlık alanları</div>
                <h2 className="h-section" style={{ maxWidth: 720 }}>Bir alanda derinleş: eğitimleri tek yolculukta topla</h2>
              </div>
              <Link href="/programlar" className="btn btn-secondary" style={{ fontSize: 16, padding: "11px 20px" }}>
                Tüm uzmanlık alanları
                <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
            </div>
            <div className="course-grid">
              {programs.map((offer, i) => <ProgramCard key={offer.program.id} offer={offer} color={courseColor(i)} delay={courseDelay(i)} loggedIn={!!user} />)}
            </div>
          </section>
        )}

        <div id="uzman-gorusme" className="anchor"><ExpertMeetings /></div>

        <HomePosts blog={blog} news={news} />
      </main>
    </>
  );
}
