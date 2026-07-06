import Image from "next/image";
import Link from "next/link";

const OBJECTIVES = [
  "Increase public awareness of dementia and mental health conditions through community education, advocacy, faith-based outreach, and public discussions that reduce stigma and misinformation.",
  "Promote dignity and humane treatment of people living with dementia by educating families, health professionals, caregivers, and communities about the needs, behaviors, and rights of affected individuals.",
  "Provide practical caregiver education and support including guidance on communication, nutrition, safety, medication support, daily routines, behavioral changes, caregiver stress, and end-of-life care.",
  "Create caregiver support networks where family members and caregivers can share experiences, receive encouragement, access counseling resources, and learn from trained professionals and one another.",
  "Support the development of adult day-care services for patients with dementia and other mental health needs, providing safe daytime supervision, social interaction, activities, meals, and respite for families.",
  "Advance geriatric care services for older adults who require companionship, monitoring, rehabilitation support, social engagement, and assistance with daily living.",
  "Partner with hospitals, community organizations, churches, health professionals, and government agencies to improve access to education, screening, referral pathways, and compassionate care.",
  "Advocate for policies and services that protect vulnerable adults and promote mental health, aging, caregiver support, and community-based care.",
];

const VALUES = [
  { name: "Compassion", body: "Every patient deserves kindness, patience, and understanding." },
  { name: "Dignity", body: "Dementia does not diminish a person’s worth, humanity, or right to respect." },
  { name: "Family", body: "Families and caregivers are essential partners in care and must be supported." },
  { name: "Faith & Hope", body: "We believe in serving with humility, love, and hope, especially during difficult seasons." },
  { name: "Education", body: "Knowledge reduces fear, stigma, and harmful practices." },
  { name: "Community", body: "Better care requires communities that are informed, engaged, and willing to protect their most vulnerable members." },
];

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <Link href="/" className="brand">
          <span className="crest">✦</span>
          <span className="org">Dominica Mental Health Foundation</span>
        </Link>
        <nav>
          <Link href="#about">About</Link>
          <Link href="#mission">Mission</Link>
          <Link href="#objectives">Objectives</Link>
          <Link href="#priority-project">Priority Project</Link>
          <Link href="#involved">Get Involved</Link>
          <Link href="#contact">Contact</Link>
          <a
            href="https://tinyurl.com/Dominica-5k-Run-Walk"
            target="_blank"
            rel="noopener noreferrer"
            className="btn primary nav-donate"
          >
            Donate
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-image-wrap">
            <Image
              src="/images/hero-mami.jpg"
              alt="Mami Dominica Nkie seated on a couch"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center 20%" }}
            />
            <div className="hero-overlay" />
          </div>
          <div className="hero-text">
            <div className="eyebrow">A 501(c)(3) Not-for-Profit</div>
            <h1>Compassionate care for those living with dementia.</h1>
            <p className="honor">In Honor of Mami Dominica Nkie</p>
            <p className="lede">
              We advance awareness, dignity, and care for people living with dementia
              and other mental health conditions, while supporting caregivers,
              families, and older adults in Cameroon and underserved communities.
            </p>
            <div className="cta-row">
              <a
                href="https://tinyurl.com/Dominica-5k-Run-Walk"
                target="_blank"
                rel="noopener noreferrer"
                className="btn primary"
              >
                Donate to the 5K Run/Walk
              </a>
              <Link href="#about" className="btn ghost">Our Story</Link>
            </div>
          </div>
        </section>

        {/* ABOUT / MAMI'S STORY */}
        <section id="about" className="about">
          <div className="about-grid">
            <div className="about-image">
              <Image
                src="/images/mami-story.jpg"
                alt="Mami Dominica Nkie outdoors in a cream knit sweater and light blue top"
                width={480}
                height={600}
                style={{ width: "100%", height: "auto" }}
              />
              <div className="about-image-caption">Mami, in the years we cherish most</div>
            </div>
            <div className="about-text">
              <h2>Our Story</h2>
              <p>
                The Dominica Mental Health Foundation, NFP was established in honor of
                Mami Dominica Nkie, born on July 3, 1939. Mami came from very humble
                beginnings and lived a life defined by faith, humility, hard work,
                generosity, compassion, and devotion to her family and community.
              </p>
              <p>
                For more than fourteen years, Mami has lived with dementia. Her journey,
                and the experience of caring for her, has revealed both the profound
                emotional burden of dementia and the urgent need for better awareness,
                compassion, resources, and support for patients and families affected
                by mental health conditions in Cameroon and beyond.
              </p>
              <blockquote>
                “Too often, individuals living with dementia are misunderstood,
                isolated, neglected, or treated without the dignity they deserve.
                Their caregivers may feel overwhelmed, unsupported, and alone.
                The Dominica Mental Health Foundation was created to help change
                that reality.”
              </blockquote>
              <p>
                Through education, advocacy, caregiver support, and the future
                development of adult day-care and geriatric services, the
                Foundation will carry forward Mami Dominica Nkie’s legacy of love,
                faith, service, and compassion.
              </p>

              <div className="mama-africa-callout">
                <Image
                  src="/images/mama-africa-tanzania.jpg"
                  alt="Mami in a 'Mama Africa Tanzania' t-shirt"
                  width={400}
                  height={500}
                  style={{ width: "100%", height: "auto", borderRadius: 8 }}
                />
                <div>
                  <h3 className="mama-title">Mama Africa</h3>
                  <p>
                    To her grandchildren and the family, Mami was more than a
                    name — she was a continent of love. The shirt she wore
                    in her later years, with the outline of the African
                    continent at its heart, was a daily reminder of who she
                    was and where her people came from. The Foundation carries
                    that symbol forward — care rooted in dignity, family, and
                    a continent that is finally ready to care for its elders
                    the way they deserve.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MISSION / VISION / VALUES — with the powerful BW portrait + the red blouse "today" portrait */}
        <section id="mission" className="mission">
          <div className="mission-grid">
            <div className="mission-portraits">
              <Image
                src="/images/mami-red-blouse.jpg"
                alt="Mami in a red blouse, standing in the living room with an African sunset painting behind her"
                width={600}
                height={750}
                style={{ width: "100%", height: "auto" }}
              />
              <p className="portrait-caption">
                Mami in her home — the woman of today, the soul of yesterday.
              </p>
            </div>
            <div className="mission-text">
              <h2>Mission, Vision &amp; Values</h2>
              <div className="mvv">
                <div className="card">
                  <h3>Our Mission</h3>
                  <p>
                    To improve awareness, understanding, dignity, and care for
                    individuals living with dementia and other mental health
                    conditions, while supporting caregivers, families, and older
                    adults in Cameroon and underserved communities.
                  </p>
                </div>
                <div className="card">
                  <h3>Our Vision</h3>
                  <p>
                    A society in which every person affected by dementia, mental
                    illness, or aging receives compassionate, respectful, culturally
                    appropriate care; every caregiver has access to education and
                    support; and no family faces the journey alone.
                  </p>
                </div>
                <div className="card">
                  <h3>Our Purpose</h3>
                  <p>
                    The Foundation honors Mami Dominica Nkie’s legacy by promoting
                    compassion for vulnerable people, strengthening families, and
                    creating practical pathways for better mental health and
                    geriatric care.
                  </p>
                </div>
              </div>
              <h3 className="values-heading">Guiding Values</h3>
              <div className="values-list">
                {VALUES.map((v) => (
                  <div className="v" key={v.name}>
                    <strong>{v.name}</strong>
                    <p>{v.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CORE OBJECTIVES */}
        <section id="objectives">
          <h2>Core Objectives</h2>
          <p className="lede">
            Eight concrete commitments that guide our work, our partnerships, and
            our advocacy. We pursue them in Cameroon and in underserved communities
            around the world.
          </p>
          <ol className="objectives">
            {OBJECTIVES.map((o, i) => (
              <li key={i}>
                <span className="num">{i + 1}</span>
                <p>{o}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* PRIORITY PROJECT — Adult Day Care in Cameroon (early-stage) */}
        <section id="priority-project" className="priority-project">
          <div className="pp-eyebrow">Priority Project · Early-stage roadmap</div>
          <h2>Build an Adult Day Care in Cameroon.</h2>
          <p className="lede">
            Of every commitment the Foundation makes, this is the one that
            changes daily life for families the soonest. A safe daytime
            home for older adults living with dementia and other mental
            health needs — and a few hours of rest for the family members
            who care for them around the clock.
          </p>

          <div className="pp-grid">
            <div className="pp-card pp-vision">
              <h3>The vision</h3>
              <p>
                A welcoming day program in Cameroon where older adults
                receive compassionate supervision, social connection,
                nutritious meals, and meaningful activity — and where
                caregivers get the respite and support they need to keep
                caring at home.
              </p>
            </div>

            <div className="pp-card pp-status">
              <h3>Where we are</h3>
              <p>
                We are at the beginning of the roadmap — assembling a
                founding team, identifying partner communities, and
                mapping the operating model that will let this program
                serve families well and endure.
              </p>
            </div>
          </div>

          <h3 className="pp-roadmap-heading">The road ahead</h3>
          <ol className="pp-roadmap">
            <li>
              <span className="num">1</span>
              <div>
                <strong>Secure an initial operating site</strong>
                <p>Identify a partner facility or buildable location in Cameroon that can host the program.</p>
              </div>
            </li>
            <li>
              <span className="num">2</span>
              <div>
                <strong>Recruit local staff</strong>
                <p>Hire a care coordinator and trained health aides from the community we will serve.</p>
              </div>
            </li>
            <li>
              <span className="num">3</span>
              <div>
                <strong>Develop the program</strong>
                <p>Design daily routines, activities, nutrition, and family check-in workflows grounded in dignity.</p>
              </div>
            </li>
            <li>
              <span className="num">4</span>
              <div>
                <strong>Open the doors</strong>
                <p>Begin a pilot intake with the first families and learn alongside them.</p>
              </div>
            </li>
            <li>
              <span className="num">5</span>
              <div>
                <strong>Document, learn, expand</strong>
                <p>Capture what works (and what does not), then grow capacity to serve more families.</p>
              </div>
            </li>
          </ol>

          <div className="pp-cta-row">
            <p>
              <strong>Every gift to the Foundation moves this project forward.</strong>{" "}
              The 5K Run/Walk is our first major fundraising push to seed the day care.
            </p>
            <a
              href="https://tinyurl.com/Dominica-5k-Run-Walk"
              target="_blank"
              rel="noopener noreferrer"
              className="btn primary"
            >
              Support the Day Care
            </a>
          </div>
        </section>

        {/* A GALLERY OF HER LIFE — small tribute section */}
        <section className="gallery">
          <h2>Her Life</h2>
          <p className="lede">
            A few of the moments her family has shared — across seasons, places,
            and the years of her journey with dementia.
          </p>
          <div className="gallery-grid">
            <Image src="/images/mami-bw-indoor-portrait.jpg" alt="Mami seated indoors in a cream cable-knit sweater, soft afternoon light" width={400} height={500} style={{ width: "100%", height: "auto" }} />
            <Image src="/images/mami-bw-portrait.jpg" alt="Mami in a black-and-white close-up portrait" width={400} height={500} style={{ width: "100%", height: "auto" }} />
            <Image src="/images/mami-scarf-portrait.jpg" alt="Mami in a cable-knit white scarf" width={400} height={500} style={{ width: "100%", height: "auto" }} />
            <Image src="/images/mami-pink-hoodie-pool.jpg" alt="Mami in a pink hoodie by a resort pool, orange parasol behind her" width={400} height={500} style={{ width: "100%", height: "auto" }} />
            <Image src="/images/mami-outdoors.jpg" alt="Mami walking on a residential street" width={400} height={500} style={{ width: "100%", height: "auto" }} />
            <Image src="/images/mami-yellow-tee-pool.jpg" alt="Mami in a yellow t-shirt by a pool, bougainvillea and mountain views" width={400} height={500} style={{ width: "100%", height: "auto" }} />
            <Image src="/images/mami-burgundy-sweater.jpg" alt="Mami in a burgundy turtleneck" width={400} height={500} style={{ width: "100%", height: "auto" }} />
            <Image src="/images/mami-pink-blouse-portrait.jpg" alt="Mami in a soft pink blouse and headwrap, white shutters behind" width={400} height={500} style={{ width: "100%", height: "auto" }} />
            <Image src="/images/mama-africa-tanzania.jpg" alt="Mami in a 'Mama Africa Tanzania' t-shirt" width={400} height={500} style={{ width: "100%", height: "auto" }} />
            <Image src="/images/mami-yellow-tee-outdoors.jpg" alt="Mami in a yellow t-shirt, full-length outdoor portrait with palms and mountains" width={400} height={500} style={{ width: "100%", height: "auto" }} />
          </div>
        </section>

        {/* GET INVOLVED */}
        <section id="involved">
          <h2>Get Involved</h2>
          <p className="lede">
            Whether you can give, serve, or simply amplify our work, there is a
            place for you in this mission.
          </p>
          <div className="involved">
            <div className="card">
              <h3>Donate</h3>
              <p>
                Your gift funds caregiver education, day-care development, and
                outreach to families affected by dementia in Cameroon. Give
                through our official 5K Run/Walk fundraising page.
              </p>
              <a
                href="https://tinyurl.com/Dominica-5k-Run-Walk"
                target="_blank"
                rel="noopener noreferrer"
                className="btn primary"
              >
                Give to the 5K Run/Walk
              </a>
            </div>
            <div className="card">
              <h3>Volunteer</h3>
              <p>
                Skilled professionals, community leaders, and caregivers —
                your time and expertise move this work forward.
              </p>
              <a
                href="mailto:volunteer@dominicamhf.org?subject=Volunteering"
                className="btn outline"
              >
                Volunteer
              </a>
            </div>
            <div className="card">
              <h3>Partner</h3>
              <p>
                Hospitals, churches, NGOs, and government agencies — let’s
                build referral pathways and shared care together.
              </p>
              <a
                href="mailto:partner@dominicamhf.org?subject=Partnership%20inquiry"
                className="btn outline"
              >
                Partner with us
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <h2>Contact</h2>
          <p className="lede">
            Reach out — for questions, media, partnerships, or to share your own
            story. We read every message.
          </p>
          <form
            className="contact-form"
            action="mailto:hello@dominicamhf.org"
            method="post"
            encType="text/plain"
          >
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" type="text" required />

            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required />

            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" required />

            <button type="submit" className="btn primary">
              Send message
            </button>
            <p className="note">
              This form opens your mail client to{" "}
              <a href="mailto:hello@dominicamhf.org">hello@dominicamhf.org</a>.
              We’ll be in touch within a few days.
            </p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          <strong>Dominica Mental Health Foundation, NFP</strong>
        </p>
        <p>In Honor of Mami Dominica Nkie · Born July 3, 1939</p>
        <p>hello@dominicamhf.org</p>
        <p style={{ marginTop: 16, fontSize: 11, color: "var(--muted)" }}>
          © {new Date().getFullYear()} Dominica Mental Health Foundation. A registered
          not-for-profit.
        </p>
      </footer>
    </>
  );
}
