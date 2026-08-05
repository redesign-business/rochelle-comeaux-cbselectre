const cta = "Start Your Search";

export default function Home() {
  return (
    <main>
      <style>{`
        :root { --navy:#061c2f; --blue:#093d72; --cream:#f3efe6; --gold:#c79a53; --ink:#102435; }
        * { box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        body { margin:0; color:var(--ink); background:#faf9f6; font-family:Arial, Helvetica, sans-serif; }
        a { color:inherit; }
        .serif { font-family:Georgia, 'Times New Roman', serif; }
        .top { background:var(--navy); color:#fff; text-align:center; padding:9px 20px; font-size:12px; letter-spacing:.14em; text-transform:uppercase; }
        nav { height:88px; display:flex; align-items:center; justify-content:space-between; padding:0 6vw; background:#fff; border-bottom:1px solid #dcd8cf; position:relative; z-index:3; }
        .brand { display:flex; align-items:center; gap:18px; text-decoration:none; }
        .brand img { width:148px; height:auto; }
        .brand-name { border-left:1px solid #bbb5aa; padding-left:18px; line-height:1.25; }
        .brand-name strong { display:block; font:20px Georgia,serif; }
        .brand-name span { font-size:10px; letter-spacing:.16em; text-transform:uppercase; }
        .links { display:flex; align-items:center; gap:28px; font-size:12px; letter-spacing:.11em; text-transform:uppercase; }
        .links a { text-decoration:none; }
        .button { display:inline-block; padding:15px 24px; background:var(--gold); color:#071b2d; text-decoration:none; font-weight:700; font-size:12px; letter-spacing:.12em; text-transform:uppercase; transition:.2s; }
        .button:hover { background:#e0b978; transform:translateY(-2px); }
        .hero { min-height:690px; position:relative; display:flex; align-items:flex-end; overflow:hidden; color:#fff; }
        .hero>img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
        .hero:after { content:''; position:absolute; inset:0; background:linear-gradient(90deg,rgba(3,18,32,.84) 0%,rgba(3,18,32,.45) 48%,rgba(3,18,32,.08) 80%),linear-gradient(0deg,rgba(3,18,32,.55),transparent 50%); }
        .hero-copy { position:relative; z-index:1; width:min(720px,88vw); margin:0 0 80px 7vw; }
        .eyebrow { display:flex; align-items:center; gap:12px; margin-bottom:18px; color:#ecd2a4; font-size:11px; font-weight:700; letter-spacing:.22em; text-transform:uppercase; }
        .eyebrow:before { content:''; width:38px; height:1px; background:currentColor; }
        h1 { margin:0 0 22px; font:clamp(50px,7vw,96px)/.94 Georgia,serif; letter-spacing:-.045em; }
        .hero p { max-width:580px; margin:0 0 32px; font:20px/1.6 Georgia,serif; color:#f2f1ed; }
        .proofbar { display:grid; grid-template-columns:repeat(3,1fr); background:var(--navy); color:#fff; padding:0 6vw; }
        .proof { padding:36px 4vw; border-right:1px solid rgba(255,255,255,.16); }
        .proof:last-child { border:0; }
        .proof b { display:block; color:#e5bd7f; font:38px Georgia,serif; margin-bottom:7px; }
        .proof span { font-size:12px; line-height:1.6; letter-spacing:.08em; text-transform:uppercase; }
        section { padding:110px 7vw; }
        .intro { display:grid; grid-template-columns:.8fr 1.2fr; gap:8vw; align-items:center; background:var(--cream); }
        .portrait-wrap { position:relative; padding:0 0 34px 34px; }
        .portrait-wrap:before { content:''; position:absolute; left:0; bottom:0; width:72%; height:82%; border:1px solid var(--gold); }
        .portrait-wrap img { position:relative; display:block; width:100%; max-height:580px; object-fit:contain; object-position:bottom; background:#e1ddd3; }
        h2 { margin:0 0 24px; color:var(--navy); font:clamp(38px,5vw,64px)/1.04 Georgia,serif; letter-spacing:-.035em; }
        .lead { margin:0 0 32px; font:20px/1.7 Georgia,serif; color:#40505c; }
        .quote { padding:22px 0 22px 24px; border-left:2px solid var(--gold); color:var(--blue); font:italic 18px/1.6 Georgia,serif; }
        .reach { color:#fff; background:var(--blue); }
        .reach h2 { color:#fff; max-width:820px; }
        .reach-head { display:flex; justify-content:space-between; align-items:end; gap:40px; margin-bottom:54px; }
        .reach-head p { max-width:440px; line-height:1.7; color:#d6e2ed; }
        .reach-grid { display:grid; grid-template-columns:1.25fr .75fr; gap:24px; }
        .reach-photo { min-height:480px; position:relative; overflow:hidden; }
        .reach-photo img { width:100%; height:100%; object-fit:cover; position:absolute; }
        .reach-card { background:#fff; color:var(--ink); padding:54px; display:flex; flex-direction:column; justify-content:space-between; }
        .reach-card .number { color:var(--gold); font:72px Georgia,serif; }
        .reach-card h3 { font:30px/1.15 Georgia,serif; color:var(--navy); }
        .reach-card p { line-height:1.7; color:#596773; }
        .recognition { background:#fff; text-align:center; }
        .recognition>p { max-width:690px; margin:0 auto 48px; color:#5a6873; line-height:1.7; }
        .awards { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; align-items:stretch; }
        .award { border:1px solid #ddd8cf; padding:32px 22px; min-height:210px; display:grid; place-items:center; background:#faf9f6; }
        .award img { width:100%; height:130px; object-fit:contain; }
        .luxury { display:grid; grid-template-columns:1fr 1fr; min-height:640px; padding:0; background:var(--navy); color:#fff; }
        .luxury img { width:100%; height:100%; object-fit:cover; }
        .luxury-copy { padding:90px 8vw; display:flex; flex-direction:column; justify-content:center; }
        .luxury h2 { color:#fff; }
        .luxury p { color:#d5dee5; font:18px/1.75 Georgia,serif; margin:0 0 34px; }
        .luxury .button { align-self:flex-start; }
        .faq { display:grid; grid-template-columns:.75fr 1.25fr; gap:9vw; background:var(--cream); }
        details { border-top:1px solid #c8c2b7; padding:24px 0; }
        details:last-child { border-bottom:1px solid #c8c2b7; }
        summary { cursor:pointer; font:20px Georgia,serif; color:var(--navy); }
        details p { line-height:1.7; color:#586570; padding-right:30px; }
        .final { position:relative; padding:110px 7vw; color:#fff; text-align:center; overflow:hidden; }
        .final img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
        .final:after { content:''; position:absolute; inset:0; background:rgba(3,24,42,.78); }
        .final-content { position:relative; z-index:1; max-width:760px; margin:auto; }
        .final h2 { color:#fff; }
        .final p { font:19px/1.7 Georgia,serif; margin:0 0 32px; }
        footer { background:#031522; color:#aebbc5; padding:48px 7vw; display:flex; justify-content:space-between; gap:30px; font-size:12px; line-height:1.7; }
        footer strong { color:#fff; font:20px Georgia,serif; display:block; margin-bottom:8px; }
        @media (max-width:850px) {
          nav { height:76px; padding:0 5vw; } .brand img { width:120px; } .brand-name,.links>a:not(.button) { display:none; }
          .hero { min-height:620px; } .hero-copy { margin:0 6vw 55px; } .proofbar { grid-template-columns:1fr; padding:0 6vw; } .proof { border-right:0; border-bottom:1px solid rgba(255,255,255,.16); padding:26px 0; }
          section { padding:75px 6vw; } .intro,.faq { grid-template-columns:1fr; } .portrait-wrap { max-width:520px; }
          .reach-head { display:block; } .reach-grid,.luxury { grid-template-columns:1fr; } .reach-photo { min-height:350px; } .reach-card { padding:38px; } .luxury img { height:420px; } .luxury-copy { padding:70px 7vw; }
          .awards { grid-template-columns:1fr 1fr; } footer { flex-direction:column; }
        }
        @media (max-width:500px) { .brand-name { display:none; } .button { padding:13px 15px; } .awards { grid-template-columns:1fr; } h1 { font-size:49px; } }
      `}</style>

      <div className="top">Local insight. Global reach. Exceptional representation.</div>
      <nav aria-label="Primary navigation">
        <a className="brand" href="#top">
          <img src="/images/logo_1-d1f43bb4e9.png" alt="Coldwell Banker Select" />
          <div className="brand-name"><strong>Rochelle Comeaux</strong><span>Real Estate</span></div>
        </a>
        <div className="links">
          <a href="#approach">Approach</a><a href="#reach">Reach</a><a href="#luxury">Luxury</a>
          <a className="button" href="https://www.cbselectre.com/Search/">{cta}</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <img src="/images/luxury-mountain-home-sm-918eac586f.jpg" alt="Mountain home in Northern Nevada" />
        <div className="hero-copy">
          <div className="eyebrow">Northern California · Lake Tahoe · Northern Nevada</div>
          <h1>Where your next chapter begins.</h1>
          <p>Thoughtful real estate guidance, grounded in local knowledge and backed by one of the nation’s most trusted networks.</p>
          <a className="button" href="https://www.cbselectre.com/Search/">{cta}</a>
        </div>
      </header>

      <div className="proofbar" aria-label="Company credentials">
        <div className="proof"><b>Since 1980</b><span>More than four decades serving real estate clients</span></div>
        <div className="proof"><b>30+ offices</b><span>Across Northern California, Tahoe and Northern Nevada</span></div>
        <div className="proof"><b>Top 100</b><span>Consistently ranked nationally by RealTrends</span></div>
      </div>

      <section className="intro" id="approach">
        <div className="portrait-wrap"><img src="/images/dan-jacuzzi-6cc0e6d6f8.png" alt="Dan Jacuzzi, CEO of The Select Group" /></div>
        <div>
          <div className="eyebrow">A legacy of putting clients first</div>
          <h2>Personal attention. Powerful backing.</h2>
          <p className="lead">Your move deserves an advocate who listens closely and a team equipped to carry every detail from the first conversation through close of escrow and beyond.</p>
          <p>Rochelle brings the personal, responsive experience clients expect, supported by the reach of Coldwell Banker Select and more than 1,000 agents across the region.</p>
          <div className="quote">“Redefining real estate with each exceptional customer experience.”<br />— Dan Jacuzzi, CEO</div>
        </div>
      </section>

      <section className="reach" id="reach">
        <div className="reach-head">
          <div><div className="eyebrow">Strength in every market</div><h2>Rooted here. Connected everywhere.</h2></div>
          <p>From city neighborhoods to mountain retreats, local expertise is amplified by a network built to give buyers and sellers an advantage.</p>
        </div>
        <div className="reach-grid">
          <div className="reach-photo"><img src="/images/find-agent-07d0021c19.jpg" alt="Coldwell Banker Select real estate professional" /></div>
          <div className="reach-card">
            <div className="number">#1</div>
            <div><h3>The largest real estate company in Northern Nevada</h3><p>Coldwell Banker Select grew to the region’s largest company within four years of entering the market, with service extending across Nevada, Tahoe and Northern California.</p></div>
          </div>
        </div>
      </section>

      <section className="recognition">
        <div className="eyebrow" style={{ justifyContent: "center" }}>Recognized performance</div>
        <h2>Proven at a national scale.</h2>
        <p>The Select Group has consistently earned a place among the RealTrends Top 100 firms, ranked 94th nationally for sales volume and 77th for units sold.</p>
        <div className="awards">
          <div className="award"><img src="/images/awards-designations-2022_33-17e3e005de.jpg" alt="Coldwell Banker 33 award designation" /></div>
          <div className="award"><img src="/images/awards-designations-2022_chairmans-5c48207040.jpg" alt="Coldwell Banker Chairman's Circle designation" /></div>
          <div className="award"><img src="/images/awards-designations-2022_rismedia-ce3924a99c.jpg" alt="RISMedia recognition" /></div>
          <div className="award"><img src="/images/awards-designations-2022_premier-office-0252b1e473.jpg" alt="Coldwell Banker Premier Office designation" /></div>
        </div>
      </section>

      <section className="luxury" id="luxury">
        <img src="/images/luxury-home-entrance-sm-feafa22b47.jpg" alt="Entrance of an exceptional luxury home" />
        <div className="luxury-copy">
          <div className="eyebrow">Coldwell Banker Global Luxury</div>
          <h2>Exceptional homes deserve exceptional reach.</h2>
          <p>Connect your property to elite Luxury Property Specialists, global relationships and a brand responsible for $288 million in daily luxury real estate sales.</p>
          <a className="button" href="https://www.cbselectre.com/Search/">{cta}</a>
        </div>
      </section>

      <section className="faq">
        <div><div className="eyebrow">Good to know</div><h2>Questions, answered.</h2></div>
        <div>
          <details open><summary>What areas do you serve?</summary><p>Coldwell Banker Select serves Northern California, Lake Tahoe and Northern Nevada through more than 30 offices.</p></details>
          <details><summary>How does the Coldwell Banker network help sellers?</summary><p>It combines strong digital visibility with local marketing expertise. Nationally, Coldwell Banker homes sell for an average of 13.7% more than homes sold by other real estate companies.</p></details>
          <details><summary>What support is available beyond buying or selling?</summary><p>The Select family brings together lending, title and escrow, relocation, residential and commercial property management, and real estate education.</p></details>
          <details><summary>When is a seller fee paid?</summary><p>No fee is paid unless and until your home is sold and closed.</p></details>
        </div>
      </section>

      <section className="final" id="contact">
        <img src="/images/20251124142837775782000000-o-38873e54ec.jpg" alt="Luxury home in Reno, Nevada" />
        <div className="final-content"><div className="eyebrow" style={{ justifyContent: "center" }}>Your move starts here</div><h2>Let’s find the place that feels like yours.</h2><p>Explore the market with clear guidance, responsive service and a network built to move you forward.</p><a className="button" href="https://www.cbselectre.com/Search/">{cta}</a></div>
      </section>

      <footer>
        <div><strong>Rochelle Comeaux</strong>Coldwell Banker Select Real Estate<br />Northern California · Lake Tahoe · Northern Nevada</div>
        <div>Each office is independently owned and operated.<br />Coldwell Banker supports the Fair Housing Act and Equal Opportunity Act.</div>
        <div>© 2026 Coldwell Banker Select Real Estate</div>
      </footer>
    </main>
  );
}
