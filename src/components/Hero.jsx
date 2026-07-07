export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-razor">
        <div className="razor-line"></div>
      </div>
      <span className="hero-eyebrow">Est. Hilltop &mdash; Traditional Craft, Modern Edge</span>
      <h1>
        <span className="line"><span>SHARP CUTS,</span></span>
        <span className="line"><span>higher ground.</span></span>
      </h1>
      <p className="hero-sub">
        No fades that fall flat. No small talk you didn't ask for &mdash; unless you want it.
        Hilltop is three chairs, three specialists, and one standard: leave looking better
        than you walked in.
      </p>
      <div className="hero-ctas">
        <a
          className="btn btn-primary"
          href="https://wa.me/254712345678?text=Hi%20Hilltop%2C%20I%27d%20like%20to%20book%20a%20cut"
          target="_blank"
          rel="noreferrer"
        >
          Book on WhatsApp &rarr;
        </a>
        <a className="btn btn-outline" href="#services">See Services & Prices</a>
      </div>
    </section>
  )
}
