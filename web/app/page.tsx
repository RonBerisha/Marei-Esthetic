/* eslint-disable @next/next/no-img-element -- plain <img> keeps the ported markup, parallax and lightbox simple */
import { ArrowDown } from "lucide-react";
import { OrbitHero, type OrbitRingCard } from "@/components/ui/orbit-cards-hero";
import { TestimonialsSection, type Testimonial } from "@/components/ui/testimonials-6";
import { SiteEffects } from "@/components/site-effects";

const TEL = "tel:+38344200757";
const IG = "https://www.instagram.com/mareiesthetic";
const MAPS = "https://www.google.com/maps/place/Marei+Esthetic+Prishtina/@42.6601116,21.1668083,17z";
const DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=Marei+Esthetic+Prishtina";
const thumb = (name: string) => `/images/thumbs/${name}.webp`;

const NAV = [
  { href: "#sherbimet", label: "Shërbimet" },
  { href: "#studioja", label: "Studioja" },
  { href: "#galeria", label: "Galeria" },
  { href: "#vleresimet", label: "Vlerësimet" },
  { href: "#kontakti", label: "Kontakti" },
];

const ROSE = "linear-gradient(150deg,#d98f82,#A9574B)";
const INK = "linear-gradient(150deg,#5d7a74,#1F3A34)";
const MINT = "linear-gradient(150deg,#a9d6c3,#5e9e86)";
const RING_CARDS: OrbitRingCard[] = [
  { title: "Thonjtë", text: "Manikyr dhe pedikyr", tone: ROSE },
  { title: "Depilim", text: "Fytyrë dhe trup", tone: INK },
  { title: "Vetullat", text: "Formë natyrale", tone: MINT },
  { title: "Lash lift", text: "Sy më të hapur", tone: ROSE },
  { title: "Nxirje", text: "Ngjyrë e artë", tone: INK },
  { title: "Kujdes", text: "Kabina private", tone: MINT },
];
const SPARKLE = '<svg viewBox="0 0 12 12"><path d="M6 .8C6.4 4 7.9 5.6 11.2 6 7.9 6.4 6.4 8 6 11.2 5.6 8 4.1 6.4.8 6 4.1 5.6 5.6 4 6 .8z" fill="#fff"/></svg>';

// Real Google Maps reviews (5 of 135 visible without signing in), translated into Albanian.
const REVIEWS: Testimonial[] = [
  {
    quote: "„Kisha një përvojë të mrekullueshme te Marei Esthetic! Vajza që m’i bëri thonjtë ishte shumë e sjellshme, e duruar dhe e vëmendshme ndaj çdo detaji. E mori kohën që gjithçka të dilte e përsosur dhe jam shumë e kënaqur me rezultatin.”",
    name: "Viola",
    role: "Local Guide",
    company: "Google",
  },
  {
    quote: "„Kisha një përvojë fantastike këtu! Të gjithë ishin shumë të sjellshëm, mikpritës dhe profesionalë. M’i dëgjuan dëshirat dhe u siguruan që ta kuptonin saktësisht çfarë doja.”",
    name: "Ditte Simonsen",
    role: "Vlerësim në Google",
  },
  {
    quote: "„Jam kliente e rregullt në këtë studio prej kohësh dhe nuk mund ta rekomandoj më shumë. Shërbimi është gjithmonë i shkëlqyer, qoftë për depilim, nxirje apo thonj.”",
    name: "Endera Sahiti",
    role: "Vlerësim në Google",
  },
  {
    quote: "„Staf i mrekullueshëm dhe shërbim i mrekullueshëm! I bëj thonjtë këtu rregullisht dhe gjithmonë më pëlqejnë shumë rezultatet. E rekomandoj me gjithë zemër!”",
    name: "Alisa Mjeku",
    role: "Vlerësim në Google",
  },
  {
    quote: "„Këtu ndihem gjithmonë shumë rehat. Ekipi është jashtëzakonisht i sjellshëm dhe mikpritës, dhe salloni është gjithmonë i pastër. E marrin kohën e duhur dhe sigurohen që të jeni vërtet e kënaqur me rezultatin.”",
    name: "Verona Halili",
    role: "Vlerësim në Google",
  },
];

const STAR = "m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z";
function Stars({ small }: { small?: boolean }) {
  return (
    <span className={small ? "stars stars--sm" : "stars"} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24"><path d={STAR} /></svg>
      ))}
    </span>
  );
}
const ArrowUpRight = () => <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg>;
const Phone = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
);

const SERVICES = [
  { img: "thonj-bordo", w: 1600, h: 1205, alt: "Thonj të lyer në ngjyrë bordo", title: "Thonjtë", text: "Manikyr dhe pedikyr, me gel ose lyerje klasike, në formën dhe ngjyrën që zgjidhni ju. Punë e duruar, me vëmendje te çdo detaj.", feature: true },
  { img: "silk-skin", w: 480, h: 608, alt: "Silk Skin Studio: depilim për lëkurë të lëmuar", title: "Depilim me dyll", text: "Për fytyrë dhe trup, i shpejtë dhe i butë me lëkurën. Shërbimi për të cilin na shkruajnë më shpesh në Google." },
  { img: "vetulla", w: 900, h: 1600, alt: "Specialistja duke formësuar vetullat e një klienteje", title: "Vetullat", text: "Formësim i vetullave sipas tipareve të fytyrës suaj, për një shikim të pastër e natyral." },
  { img: "qerpike", w: 1320, h: 935, alt: "Qerpikë të ngritur dhe të përkulur pas trajtimit lash lift", title: "Lash lift", text: "Ngritje dhe përkulje e qerpikëve tuaj natyralë, që sytë të duken më të hapur pa zgjatime." },
  { img: "kabina", w: 1600, h: 1067, alt: "Kabina e trajtimeve me peshqirë me logon Marei", title: "Nxirje", text: "Një ngjyrë e artë dhe e njëtrajtshme e lëkurës, në një kabinë private e të qetë." },
];

const GALLERY = [
  { k: "a", img: "fasada", w: 1524, h: 1019, label: "fasada e studios gjatë ditës", alt: "Fasada e Marei Esthetic gjatë ditës, me derën rozë" },
  { k: "b", img: "thonj-nude", w: 1320, h: 1424, label: "manikyr nude", alt: "Manikyr nude me unazë" },
  { k: "c", img: "recepsioni", w: 1320, h: 843, label: "recepsioni", alt: "Recepsioni me raftet e llaqeve" },
  { k: "d", img: "qerpike", w: 1320, h: 935, label: "lash lift", alt: "Afërsi e qerpikëve pas lash lift" },
  { k: "e", img: "salla-pritjes", w: 1600, h: 1067, label: "këndi i pritjes", alt: "Këndi i pritjes me ndriçim të ngrohtë" },
  { k: "f", img: "thonj-bordo", w: 1600, h: 1205, label: "thonj bordo", alt: "Thonj bordo mbi tavolinën e manikyrit" },
  { k: "g", img: "kabina", w: 1600, h: 1067, label: "kabina e trajtimeve", alt: "Kabina e trajtimeve me shtratin dhe peshqirët Marei" },
];

const DAYS = [
  [1, "E hënë"], [2, "E martë"], [3, "E mërkurë"], [4, "E enjte"], [5, "E premte"], [6, "E shtunë"], [0, "E diel"],
] as const;

const MARQUEE = ["Manikyr", "Pedikyr", "Depilim me dyll", "Vetulla", "Lash lift", "Nxirje"];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Kalo te përmbajtja</a>

      {/* ============ HEADER ============ */}
      <header className="site-header" data-header>
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="Marei Esthetic, kthehu në fillim">
            <span className="brand-mark">MAREI</span>
            <span className="brand-sub">Esthetic</span>
          </a>
          <nav className="nav" aria-label="Navigimi kryesor">
            <ul className="nav-list">
              {NAV.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
            </ul>
          </nav>
          <a href={TEL} className="btn btn-primary btn-sm header-cta">Rezervo termin</a>
          <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Hap menynë" data-menu-toggle>
            <span /><span />
          </button>
        </div>
        <div className="mobile-menu" id="mobile-menu" hidden data-mobile-menu>
          <ul>
            {NAV.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
          </ul>
          <a href={TEL} className="btn btn-primary">Thirr: +383 44 200 757</a>
        </div>
      </header>

      <main id="main">
        <div id="top">
          {/* ============ HERO: orbit (wide screens) ============ */}
          <div className="hero-orbit">
            <OrbitHero
              nav={false}
              titleLine1="Bukuri e kujdesur"
              titleLine2="deri në detajin e fundit."
              subtitle={"Thonj, depilim, vetulla, qerpikë dhe nxirje, në një hapësirë\ntë qetë e të ndriçuar në zemër të Prishtinës."}
              primaryCta="Rezervo termin"
              primaryHref={TEL}
              secondaryCta="Shiko shërbimet"
              secondaryHref="#sherbimet"
              secondaryIcon={<ArrowDown size={11} strokeWidth={2.6} color="#fff" aria-hidden="true" />}
              centerImage={{
                src: "/images/recepsioni.webp",
                alt: "Recepsioni i Marei Esthetic me banakun ngjyrë mente dhe raftet me llaqe thonjsh",
                style: { left: 529, top: 470, width: 400, height: 530, borderRadius: "200px 200px 0 0", objectFit: "cover", objectPosition: "6% 50%" },
              }}
              ringCards={RING_CARDS}
              ringImages={[thumb("thonj-nude"), thumb("qerpike"), thumb("fasada-nate"), thumb("thonj-bordo")]}
              ringHazeImage={thumb("salla-pritjes")}
              ringIcon={SPARKLE}
              leftCard={{ title: <>Thonj të kujdesur<br />me durim.</>, text: <>Manikyr dhe pedikyr,<br />me gel ose klasik.</> }}
              rightCard={{ title: <>5.0 yje<br />në Google.</>, text: <>Nga 135 vlerësime<br />klientesh.</>, avatars: [thumb("thonj-nude"), thumb("qerpike"), thumb("vetulla")] }}
              badgeText="MAREI ESTHETIC • PRISHTINË • "
              trustedText={<>Studio e drejtuar nga gratë,<br />në Rr. 43 Adrian Krasniqi.</>}
              trustedAvatars={[thumb("fasada"), thumb("vetulla"), thumb("salla-pritjes"), thumb("kabina")]}
              cornerText={<>Hënë – Shtunë<br />09:30 – 18:30</>}
            />
          </div>

          {/* ============ HERO: classic (tablets and phones) ============ */}
          <section className="hero hero-classic">
            <div className="container hero-grid">
              <div className="hero-copy">
                <p className="eyebrow" data-reveal>Studio estetike · Prishtinë</p>
                <h1 className="hero-title" data-split>Bukuri e kujdesur deri në <em>detajin e fundit.</em></h1>
                <p className="hero-lead" data-reveal>Thonj, depilim, vetulla, qerpikë dhe nxirje, në një hapësirë të qetë e të ndriçuar në zemër të Prishtinës.</p>
                <div className="hero-actions" data-reveal>
                  <a href={TEL} className="btn btn-primary"><Phone />Rezervo termin</a>
                  <a href="#sherbimet" className="btn btn-ghost">Shiko shërbimet</a>
                </div>
                <a className="rating-chip" href={MAPS} target="_blank" rel="noopener" data-reveal>
                  <Stars />
                  <span><strong>5.0</strong> · 135 vlerësime në Google</span>
                </a>
              </div>
              <div className="hero-media">
                <figure className="hero-img hero-img--main" data-clip>
                  <img src="/images/recepsioni.webp" alt="Recepsioni i Marei Esthetic me banakun ngjyrë mente dhe raftet me llaqe thonjsh" width={1320} height={843} fetchPriority="high" data-parallax />
                </figure>
                <figure className="hero-img hero-img--small" data-clip>
                  <img src="/images/thonj-nude.webp" alt="Manikyr në ngjyrë të butë nude" width={1320} height={1424} data-parallax />
                </figure>
                <div className="open-badge" data-open-badge aria-live="polite">
                  <span className="dot" />
                  <span data-open-text>E hënë – E shtunë · 09:30 – 18:30</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ============ MARQUEE ============ */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track" data-marquee>
            {[0, 1].flatMap((r) => MARQUEE.flatMap((m) => [<span key={`${r}${m}`}>{m}</span>, <i key={`${r}${m}i`} />]))}
          </div>
        </div>

        {/* ============ SERVICES ============ */}
        <section className="section section--mint" id="sherbimet">
          <div className="container">
            <header className="section-head">
              <p className="eyebrow" data-reveal>Shërbimet</p>
              <h2 className="section-title" data-split>Gjithçka që ju duhet, <em>në një vend.</em></h2>
              <p className="section-lead" data-reveal>Çdo trajtim fillon me një bisedë të shkurtër: na tregoni çfarë dëshironi dhe ne kujdesemi për pjesën tjetër.</p>
            </header>
            <div className="services">
              {SERVICES.map((s, i) => (
                <article key={s.title} className={s.feature ? "service-card service-card--feature" : "service-card"} data-card>
                  <figure className="service-img"><img src={`/images/${s.img}.webp`} alt={s.alt} width={s.w} height={s.h} loading="lazy" /></figure>
                  <div className="service-body">
                    <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="services-note" data-reveal>
              <p>Për çmimet dhe listën e plotë të trajtimeve, na telefononi ose na shkruani në Instagram.</p>
              <div className="services-note-actions">
                <a href={TEL} className="btn btn-primary btn-sm">+383 44 200 757</a>
                <a href={IG} target="_blank" rel="noopener" className="btn btn-ghost btn-sm">@mareiesthetic</a>
              </div>
            </div>
          </div>
        </section>

        {/* ============ STUDIO ============ */}
        <section className="section" id="studioja">
          <div className="container studio-grid">
            <div className="studio-media">
              <figure className="studio-img studio-img--tall" data-clip>
                <img src="/images/fasada-nate.webp" alt="Hyrja e Marei Esthetic në mbrëmje, me mbishkrimin e ndriçuar" width={1200} height={1600} loading="lazy" data-parallax />
              </figure>
              <figure className="studio-img studio-img--wide" data-clip>
                <img src="/images/salla-pritjes.webp" alt="Këndi i pritjes me kolltuk të bardhë dhe ndriçim të ngrohtë" width={1600} height={1067} loading="lazy" data-parallax />
              </figure>
            </div>
            <div className="studio-copy">
              <p className="eyebrow" data-reveal>Studioja</p>
              <h2 className="section-title" data-split>Një hapësirë ku <em>merrni frymë.</em></h2>
              <p data-reveal>Marei Esthetic është studio e drejtuar nga gratë, në Rr. 43 Adrian Krasniqi në Prishtinë. Dritë e butë, kabina private dhe pastërti e kujdesshme: një vend ku merrni kohën tuaj dhe dilni duke u ndjerë mirë.</p>
              <p data-reveal>Klientet tona kthehen sepse ndihen të dëgjuara. Ne pyesim, dëgjojmë dhe punojmë me durim derisa rezultati të jetë ashtu siç e keni menduar.</p>
              <dl className="stats">
                <div className="stat" data-reveal><dt>Vlerësimi në Google</dt><dd><span data-count="5.0" data-decimals="1">5.0</span><small>/5</small></dd></div>
                <div className="stat" data-reveal><dt>Vlerësime nga klientet</dt><dd><span data-count="135">135</span></dd></div>
                <div className="stat" data-reveal><dt>Ditë pune në javë</dt><dd><span data-count="6">6</span></dd></div>
              </dl>
            </div>
          </div>
        </section>

        {/* ============ GALLERY ============ */}
        <section className="section section--tight" id="galeria">
          <div className="container">
            <header className="section-head section-head--row">
              <div>
                <p className="eyebrow" data-reveal>Galeria</p>
                <h2 className="section-title" data-split>Brenda <em>Marei.</em></h2>
              </div>
              <a href={IG} target="_blank" rel="noopener" className="link-arrow" data-reveal>Më shumë në Instagram <ArrowUpRight /></a>
            </header>
            <div className="gallery" data-gallery>
              {GALLERY.map((g) => (
                <button key={g.k} className={`g-item g-item--${g.k}`} type="button" data-full={`/images/${g.img}.webp`} aria-label={`Zmadho: ${g.label}`}>
                  <img src={`/images/${g.img}.webp`} alt={g.alt} width={g.w} height={g.h} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ============ REVIEWS ============ */}
        <TestimonialsSection
          id="vleresimet"
          className="section section--mint reviews-wall"
          badge="Vlerësimet"
          title={<>5.0 yje nga <em className="text-primary">135 klientë.</em></>}
          titleClassName="font-heading font-normal tracking-tight text-balance text-4xl lg:text-5xl"
          description="Disa fjalë nga vlerësimet në Google Maps, të përkthyera në shqip."
          testimonials={REVIEWS}
          footer={
            <div className="reviews-cta">
              <a href={MAPS} target="_blank" rel="noopener" className="link-arrow">Lexo të gjitha vlerësimet në Google <ArrowUpRight /></a>
            </div>
          }
        />

        {/* ============ CONTACT ============ */}
        <section className="section" id="kontakti">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow" data-reveal>Kontakti</p>
              <h2 className="section-title" data-split>Rezervoni <em>terminin tuaj.</em></h2>
              <p className="section-lead" data-reveal>Na telefononi ose na shkruani në Instagram dhe ju gjejmë orarin që ju përshtatet.</p>
              <ul className="contact-list">
                <li data-reveal>
                  <span className="ci" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg></span>
                  <div><span className="cl">Adresa</span><a href={DIRECTIONS} target="_blank" rel="noopener">Rr. 43 Adrian Krasniqi, Prishtinë 10000</a></div>
                </li>
                <li data-reveal>
                  <span className="ci" aria-hidden="true"><Phone /></span>
                  <div><span className="cl">Telefoni</span><a href={TEL}>+383 44 200 757</a></div>
                </li>
                <li data-reveal>
                  <span className="ci" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" /></svg></span>
                  <div><span className="cl">Instagram</span><a href={IG} target="_blank" rel="noopener">@mareiesthetic</a></div>
                </li>
              </ul>
              <div className="hours" data-reveal>
                <h3>Orari</h3>
                <table>
                  <tbody>
                    {DAYS.map(([n, d]) => (
                      <tr key={n} data-day={n}><th scope="row">{d}</th><td>{n === 0 ? "Mbyllur" : "09:30 – 18:30"}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="contact-map" data-clip>
              <iframe title="Harta: Marei Esthetic në Prishtinë" src="https://www.google.com/maps?q=Marei+Esthetic+Prishtina&hl=sq&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              <a href={DIRECTIONS} target="_blank" rel="noopener" className="btn btn-primary map-btn">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m3 11 19-9-9 19-2-8-8-2z" /></svg>
                Merr udhëzimet
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-mark">MAREI</span>
            <span className="brand-sub">Esthetic</span>
            <p>Thonj, depilim, vetulla, qerpikë dhe nxirje në Prishtinë.</p>
          </div>
          <div className="footer-cols">
            <div><h4>Na vizitoni</h4><p>Rr. 43 Adrian Krasniqi<br />Prishtinë 10000</p></div>
            <div><h4>Orari</h4><p>E hënë – E shtunë<br />09:30 – 18:30</p></div>
            <div><h4>Na kontaktoni</h4><p><a href={TEL}>+383 44 200 757</a><br /><a href={IG} target="_blank" rel="noopener">@mareiesthetic</a></p></div>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© <span data-year>2026</span> Marei Esthetic. Të gjitha të drejtat e rezervuara.</p>
          <a href="#top" className="link-arrow">Kthehu lart <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" /></svg></a>
        </div>
      </footer>

      {/* Lightbox */}
      <dialog className="lightbox" data-lightbox aria-label="Fotografia e zmadhuar">
        <img src={undefined} alt="" data-lightbox-img />
        <button type="button" className="lightbox-close" aria-label="Mbyll" data-lightbox-close>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
      </dialog>

      <SiteEffects />
    </>
  );
}
