import Link from 'next/link';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-statement">
          I build systems, lead teams & ship software
          <br />
          that scales.
        </h1>

        <p className="hero-descriptor">
          Engineering Team Lead at{' '}
          <a href="https://ooredoo.qa" className="hero-inline-link">
            Ooredoo Qatar
          </a>
          {' '} via {' '} 
          <a href="https://ihorizons.com" className="hero-inline-link">
            iHorizons.
          </a>{' '}
          
           Based in Doha, Qatar.
        </p>

        <div className="hero-cta">
          <Link href="/about" className="button button-primary">
            About Me
          </Link>
          <Link href="/resume" className="button button-secondary">
            View Resume
          </Link>
        </div>
      </div>

      <div className="hero-portrait-wrap">
        {/* biome-ignore lint/performance/noImgElement: native img avoids next/image runtime overhead for static export */}
        <img
          src="/images/me.png"
          alt="Muhammad Haris"
          width={320}
          height={320}
          className="hero-portrait"
          loading="eager"
          decoding="async"
        />
        <p className="hero-portrait-name">Muhammad Haris</p>
      </div>
    </section>
  );
}
