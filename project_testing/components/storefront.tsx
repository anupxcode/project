'use client'

import { useState, type FormEvent } from 'react'
import Image from 'next/image'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Heart,
  Menu,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from 'lucide-react'

const products = [
  { name: 'Form 01 Low', category: 'Everyday series', price: 'BDT 2,490', oldPrice: 'BDT 2,990', image: '/form-01-sneaker.png', tag: 'Bestseller', tone: 'stone' },
  { name: 'Court 02 Suede', category: 'Court collection', price: 'BDT 2,850', oldPrice: '', image: '/court-02-sneaker.png', tag: 'New color', tone: 'green' },
  { name: 'Form 01 Low', category: 'Everyday series', price: 'BDT 2,490', oldPrice: '', image: '/form-01-sneaker.png', tag: 'Back in stock', tone: 'sand' },
]

function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <span>12.12 EDITION</span><span className="announcement-dot">✳</span>
      <span>Complimentary delivery on orders over BDT 3,000</span><span className="announcement-dot">✳</span>
      <span>Good shoes. Good days.</span>
    </div>
  )
}

function Header({ cartCount }: { cartCount: number }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="site-header">
      <button className="icon-button mobile-menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X /> : <Menu />}
      </button>
      <a className="wordmark" href="#home" aria-label="Stride Studio home">STRIDE<span>.</span></a>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        <a href="#collection" onClick={() => setMenuOpen(false)}>Shop all</a>
        <a href="#collection" onClick={() => setMenuOpen(false)}>Everyday</a>
        <a href="#story" onClick={() => setMenuOpen(false)}>Our approach</a>
        <a href="#journal" onClick={() => setMenuOpen(false)}>Journal</a>
      </nav>
      <div className="header-tools">
        <button className="icon-button search-button" aria-label="Search collection" onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4.5 4.5"/></svg></button>
        <a className="icon-button account-button" href="mailto:hello@stridestudio.example" aria-label="Contact Stride Studio"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.5-3.7 3.1-5.6 7-5.6s6.5 1.9 7 5.6"/></svg></a>
        <button className="bag-button" aria-label={`Shopping bag, ${cartCount} items`} onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}>
          <ShoppingBag aria-hidden="true" /><span className="bag-label">Bag</span><span className="bag-count">{cartCount}</span>
        </button>
      </div>
    </header>
  )
}

function ProductCard({ product, onAdd, index }: { product: typeof products[number]; onAdd: () => void; index: number }) {
  return (
    <article className={`product-card product-card-${index + 1}`}>
      <div className={`product-card-image ${product.tone}`}>
        <Image src={product.image} alt={`${product.name} sneaker in ${product.tone === 'green' ? 'forest green suede' : 'stone and chalk'}`} fill sizes="(max-width: 680px) 80vw, 30vw" />
        <span className="product-tag">{product.tag}</span>
        <button className="heart-button" aria-label={`Save ${product.name}`} onClick={(event) => event.currentTarget.classList.toggle('is-liked')}><Heart /></button>
      </div>
      <div className="product-card-info">
        <div><span className="product-category">{product.category}</span><h3>{product.name}</h3></div>
        <div className="product-price">{product.price}{product.oldPrice && <del>{product.oldPrice}</del>}</div>
      </div>
      <button className="quick-add" onClick={onAdd}>Add to bag <ArrowUpRight aria-hidden="true" /></button>
    </article>
  )
}

function Storefront() {
  const [selectedSize, setSelectedSize] = useState<number | null>(null)
  const [cartCount, setCartCount] = useState(0)
  const [toast, setToast] = useState('')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function addToBag(name: string, needsSize = false) {
    if (needsSize && !selectedSize) {
      setToast('Choose your EU size to add this pair.')
      window.setTimeout(() => setToast(''), 2800)
      document.getElementById('size-options')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setCartCount((count) => count + 1)
    setToast(`${name}${selectedSize && needsSize ? ` · size ${selectedSize}` : ''} added to your bag.`)
    window.setTimeout(() => setToast(''), 2800)
  }

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (email.trim()) setSubscribed(true)
  }

  return (
    <>
      <AnnouncementBar />
      <Header cartCount={cartCount} />
      <main id="home">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> Dhaka, Bangladesh · Since 2022</div>
            <h1 id="hero-title">Find your<br /><span>everyday</span><br />stride.</h1>
            <p>Good shoes make the miles feel lighter. Meet your new most-reached-for pair, thoughtfully chosen for wherever the day takes you.</p>
            <div className="hero-actions"><a className="button button-dark" href="#collection">Shop the collection <ArrowRight aria-hidden="true" /></a><a className="quiet-link" href="#story">Our point of view <ArrowDownRight aria-hidden="true" /></a></div>
            <div className="hero-note"><span className="note-stars" role="img" aria-label="5 out of 5 stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} aria-hidden="true" fill="currentColor" />)}</span><span>Loved by 2,000+ happy feet</span></div>
          </div>
          <div className="hero-visual">
            <Image className="hero-photo" src="/form-01-sneaker.png" alt="Form 01 low-top sneaker in stone and chalk, styled in soft afternoon light" fill priority sizes="(max-width: 760px) 100vw, 56vw" />
            <div className="hero-image-caption"><span>01 / Everyday series</span><span>Form 01 Low</span></div>
            <div className="hero-stamp"><span>MADE TO<br />MOVE YOU</span><ArrowUpRight aria-hidden="true" /></div>
            <a className="floating-product-link" href="#featured"><span className="floating-product-icon"><ArrowUpRight aria-hidden="true" /></span><span><small>Meet your new go-to</small><strong>Form 01 Low · BDT 2,490</strong></span></a>
          </div>
          <div className="hero-index">A good day starts at your feet <span>↓</span></div>
        </section>

        <section className="benefit-strip" aria-label="Shopping benefits">
          <div><ShieldCheck aria-hidden="true" /><span>Authenticity, always</span></div>
          <div><Truck aria-hidden="true" /><span>Delivery across Bangladesh</span></div>
          <div><RotateCcw aria-hidden="true" /><span>Easy 7-day size exchange</span></div>
          <div><Check aria-hidden="true" /><span>Pairs picked with intention</span></div>
        </section>

        <section className="collection-section section-wrap" id="collection">
          <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> The good ones</div><h2>Pairs with your pace.</h2></div><a className="section-link" href="#featured">Shop all pairs <ArrowUpRight aria-hidden="true" /></a></div>
          <div className="product-grid">{products.map((product, index) => <ProductCard key={`${product.name}-${index}`} product={product} index={index} onAdd={() => addToBag(product.name)} />)}</div>
        </section>

        <section className="feature-section" id="featured">
          <div className="feature-photo-wrap"><Image src="/everyday-campaign.png" alt="A pair of cream sneakers on a sunlit city sidewalk" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
          <div className="feature-copy"><div className="eyebrow"><span className="eyebrow-line" /> The everyday edit</div><p className="feature-kicker">Less fuss.<br />More <em>miles.</em></p><p className="feature-description">A great pair doesn't need to shout. Just a considered shape, a comfortable fit, and the kind of versatility that makes getting dressed feel easy.</p><a className="button button-light" href="#collection">Find your pair <ArrowRight aria-hidden="true" /></a><div className="feature-footnote">Built for real life, not just the first wear. <span>02 — 04</span></div></div>
        </section>

        <section className="featured-product section-wrap" aria-labelledby="featured-title">
          <div className="featured-image"><Image src="/form-01-sneaker.png" alt="Close product view of Form 01 Low sneaker" fill sizes="(max-width: 760px) 100vw, 50vw" /><span className="featured-image-label">The pair you keep by the door</span></div>
          <div className="featured-details">
            <div className="eyebrow"><span className="eyebrow-line" /> The one to know</div><div className="rating"><span className="rating-stars" role="img" aria-label="5 out of 5 stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} aria-hidden="true" fill="currentColor" />)}</span> 4.9 · 128 reviews</div>
            <h2 id="featured-title">Form 01<br /><span>Low</span></h2><p className="featured-description">Soft stone leather, an easy low profile, and a cushioned step that just makes sense. Your new daily uniform starts here.</p>
            <div className="featured-price"><strong>BDT 2,490</strong><del>BDT 2,990</del><span>Save 17%</span></div>
            <div className="size-control" id="size-guide"><div className="size-label-row"><label id="size-label">Choose your size <span>(EU)</span></label><a href="#size-guide">Size guide <ArrowUpRight aria-hidden="true" /></a></div><div className="size-options" id="size-options" role="group" aria-labelledby="size-label">{[39, 40, 41, 42, 43].map((size) => <button key={size} className={selectedSize === size ? 'size-option selected' : 'size-option'} aria-pressed={selectedSize === size} onClick={() => setSelectedSize(size)}>{size}</button>)}</div><p className="size-hint" aria-live="polite">{selectedSize ? `Size ${selectedSize} selected` : 'True to size. Between sizes? Go one up.'}</p></div>
            <button className="button button-dark add-button" onClick={() => addToBag('Form 01 Low', true)}>Add to bag · BDT 2,490 <ShoppingBag aria-hidden="true" /></button>
            <div className="featured-trust"><span><Truck aria-hidden="true" /> Ships in 2–4 days</span><span><RotateCcw aria-hidden="true" /> Easy exchanges</span></div>
          </div>
        </section>

        <section className="quote-section" id="journal"><div className="quote-mark">“</div><blockquote>“The pair that goes with everything — and somehow still feels like your own.”</blockquote><div className="quote-attribution"><span className="quote-stars" role="img" aria-label="5 out of 5 stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} aria-hidden="true" fill="currentColor" />)}</span><span>Raisa · Verified customer, Dhaka</span></div><div className="quote-count">01 <span>/</span> 03</div></section>

        <section className="story-section section-wrap" id="story"><div className="story-top"><div className="eyebrow"><span className="eyebrow-line" /> A little about us</div><span className="story-number">S / 01</span></div><div className="story-content"><h2>Good things<br />take you <em>places.</em></h2><div className="story-aside"><p>We’re an independent sneaker destination for people who move through life with intention. We believe in a great fit, a real conversation, and finding the pair you’ll wear until it gives out.</p><a className="quiet-link" href="mailto:hello@stridestudio.example">Get to know us <ArrowUpRight aria-hidden="true" /></a></div></div></section>

        <section className="newsletter-section"><div className="newsletter-copy"><div className="eyebrow"><span className="eyebrow-line" /> A note from us</div><h2>Good things<br />in your <em>inbox.</em></h2><p>New pairs, little stories, and the occasional good reason to step outside.</p></div><form className="newsletter-form" onSubmit={subscribe}><label htmlFor="newsletter-email">Your email address</label><div className="email-field"><input id="newsletter-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required disabled={subscribed} /><button aria-label="Subscribe to newsletter" disabled={subscribed}>{subscribed ? <Check aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}</button></div><span className="form-note" aria-live="polite">{subscribed ? 'You’re on the list. Talk soon.' : 'No noise. Unsubscribe whenever.'}</span></form><div className="newsletter-mark" aria-hidden="true">S.</div></section>
      </main>
      <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><a className="wordmark" href="#home">STRIDE<span>.</span></a><p>Good shoes. Good days.<br />Dhaka, Bangladesh · Est. 2022</p></div><div className="footer-column"><span>Explore</span><a href="#collection">All pairs</a><a href="#collection">New arrivals</a><a href="#story">Our approach</a></div><div className="footer-column"><span>Need a hand?</span><a href="mailto:hello@stridestudio.example">Contact us ↗</a><a href="#size-guide">Size guide</a><a href="#featured">Delivery & returns</a></div><div className="footer-social"><span>Come say hello</span><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram <ArrowUpRight aria-hidden="true" /></a><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook <ArrowUpRight aria-hidden="true" /></a></div></div><div className="footer-bottom"><span>© 2025 Stride Studio. All rights reserved.</span><span>Original pairs. No compromises.</span><a href="#home">Back to top ↑</a></div></footer>
      {toast && <div className="toast-message" role="status">{toast}</div>}
    </>
  )
}

export default Storefront
