import React, { useEffect, useMemo, useState } from "react";

import TravoraMap from "./Map";

import "./newstyle.css";

import { initTravoraAI } from "./TraviAI.js";

import TransportAnimation from "./TransportAnimation";





const destinations = [

  { name: "Kyoto, Japan", desc: "Temple courtyards and maple-lit rivers.", price: 185000, rating: 4.9, img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=500" },

  { name: "Lisbon, Portugal", desc: "Tiled hills, tram lines, ocean light.", price: 72000, rating: 4.7, img: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?q=80&w=500" },

  { name: "Banff, Canada", desc: "Glacier lakes and ridge-line trails.", price: 128000, rating: 4.8, img: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=500" },

  { name: "Marrakech, Morocco", desc: "Souks, spice air, desert edges.", price: 88000, rating: 4.6, img: "https://images.unsplash.com/photo-1553603227-2358aabe821e?q=80&w=500" },

  { name: "Reykjavik, Iceland", desc: "Northern lights and black-sand coast.", price: 168000, rating: 4.9, img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500" },

  { name: "Bali, Indonesia", desc: "Rice terraces and warm-water coves.", price: 95000, rating: 4.7, img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=500" },



];



const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");



const AIAssistant = React.memo(function AIAssistant() {

  useEffect(() => {

    initTravoraAI();

  }, []);



  return (

    <div className="ai-card" id="aiCard">

      <div className="ai-card-glow" />



      <div className="ai-card-head">

        <div className="ai-avatar-wrap">

          <div className="ai-avatar">✦</div>

          <div className="ai-avatar-pulse" />

        </div>

        <div>

          <div className="ai-title">Travora AI Assistant</div>

          <div className="ai-subtitle">Let's find your perfect trip in under a minute.</div>

        </div>

      </div>



      <div className="ai-progress-row" id="aiProgressRow" style={{ display: "none" }}>

        <span id="aiProgressLabel">Question 1 of 7</span>

        <div className="ai-progress-track">

          <div className="ai-progress-fill" id="aiProgressFill" />

        </div>

      </div>



      <div className="ai-body" id="aiBody">

        <div className="ai-row bot">

          <div className="ai-bubble bot">

            Tell me a little about your trip and I'll help narrow down where to go.

          </div>

        </div>

      </div>



      <div className="ai-inputrow" id="aiInputRow" style={{ display: "none" }}>

        <input

          id="aiText"

          type="text"

          autoComplete="off"

          aria-label="Ask Travora AI"

          placeholder='Say hi, or tap "Start planning"…'

        />

        <button id="aiSend" type="button" aria-label="Send message">➤</button>

      </div>



      <button className="ai-start-btn" id="aiStartBtn" type="button">

        Start planning ✦

      </button>

    </div>

  );

});



const AIResultsMount = React.memo(function AIResultsMount() {

  return <div id="ai-results-mount" />;

});



// AUTH HTML CONNECTION: /login.html and /register.html are served from Vite public/.

export default function Travora() {

  const [menuOpen, setMenuOpen] = useState(false);

  const [query, setQuery] = useState("");

  const [searchInfo, setSearchInfo] = useState("");

  const [favorites, setFavorites] = useState(new Set());

  const [toast, setToast] = useState("");

  const [email, setEmail] = useState("");

  const [subscribed, setSubscribed] = useState(false);



  useEffect(() => {

    document.title = "Travora — Plan trips like a boarding pass, not a spreadsheet";

  }, []);



  useEffect(() => {

    if (!toast) return;

    const id = setTimeout(() => setToast(""), 2400);

    return () => clearTimeout(id);

  }, [toast]);



  const filtered = useMemo(() => {

    const q = query.trim().toLowerCase();

    if (!q) return destinations;

    return destinations.filter(

      (d) => d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q)

    );

  }, [query]);



  const showToast = (message) => setToast(message);



  const toggleFavorite = (name) => {

    setFavorites((old) => {

      const next = new Set(old);

      if (next.has(name)) {

        next.delete(name);

        showToast("Removed from favorites");

      } else {

        next.add(name);

        showToast("Saved to favorites");

      }

      return next;

    });

  };



  const runSearch = () => {

    const start = document.getElementById("s-start")?.value;

    const end = document.getElementById("s-end")?.value;

    const travelers = document.getElementById("s-trav")?.value || 2;



    if (start && end && end < start) {

      showToast("End date must be after the start date.");

      return;

    }



    const q = query.trim();

    if (q) {

      setSearchInfo(`${filtered.length} result${filtered.length !== 1 ? "s" : ""} for "${q}"`);

    } else {

      setSearchInfo("");

    }



    const dateNote = start && end ? ` from ${start} to ${end}` : "";

    showToast(`Showing trips${q ? ` for "${q}"` : ""}${dateNote} · ${travelers} traveler${Number(travelers) !== 1 ? "s" : ""}`);



    document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });

  };



  const clearSearch = () => {

    setQuery("");

    setSearchInfo("");

  };



  const scrollTo = (id) => {

    setMenuOpen(false);

    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  };



  const submitNewsletter = (e) => {

    e.preventDefault();

    if (!email) return;

    setSubscribed(true);

    showToast("Subscribed — welcome aboard.");

  };



  return (

    <div className="travora-page">

      <header className="nav">

        <div className="nav-inner">

          <button className="logo" onClick={() => scrollTo("top")}>

            Travora<span className="dot">.</span>

          </button>



          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>

            <a className="active" href="/" onClick={() => setMenuOpen(false)}>Home</a>

            <a href="/#destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
              <a href="/#explore-map" onClick={() => setMenuOpen(false)}>Explore Map</a>

            <a href="/#how" onClick={() => setMenuOpen(false)}>How it works</a>

            <a href="/#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>

            <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact</a>

          </nav>



          <div className="nav-actions">

            <span className="nav-guest">

              <button className="btn btn-ghost btn-sm" onClick={() => { window.location.href = "/login.html"; }}>

                Log in

              </button>

              <button className="btn btn-primary btn-sm" onClick={() => { window.location.href = "/register.html"; }}>

                Get started

              </button>

            </span>

            <button className="nav-toggle" aria-label="Menu" onClick={() => setMenuOpen((v) => !v)}>

              <span /><span /><span />

            </button>

          </div>

        </div>

      </header>



      <section className="hero" id="top">

        <div className="container">

          <div className="hero-grid">

            <div>

              <span className="eyebrow" style={{ color: "#6FD6D4" }}>Trip planning, actually planned</span>

              <h1 className="mt-16">

                Every trip deserves <em>its own itinerary</em>, not a scattered pile of tabs.

              </h1>

              <p className="lead">

                Travora turns a destination and two dates into a real plan — budget tracked, bags packed,

                memories logged — all in one place you'll actually open again.

              </p>



              <div className="hero-cta">

                <button className="btn btn-accent" onClick={() => showToast("Your first trip starts here.")}>

                  Plan your first trip

                </button>

                <button className="btn btn-ghost" style={{ borderColor: "rgba(255,255,255,.25)", color: "#fff" }} onClick={() => scrollTo("how")}>

                  See how it works

                </button>

              </div>



              <div className="search-bar" role="search" aria-label="Search destinations">

                <div className="search-field">

                  <label htmlFor="s-dest">Destination</label>

                  <input

                    id="s-dest"

                    type="text"

                    placeholder="Where to?"

                    value={query}

                    onChange={(e) => setQuery(e.target.value)}

                    onKeyDown={(e) => e.key === "Enter" && runSearch()}

                  />

                </div>

                <div className="search-field">

                  <label htmlFor="s-start">Start date</label>

                  <input id="s-start" type="date" />

                </div>

                <div className="search-field">

                  <label htmlFor="s-end">End date</label>

                  <input id="s-end" type="date" />

                </div>

                <div className="search-field">

                  <label htmlFor="s-trav">Travelers</label>

                  <input id="s-trav" type="number" min="1" defaultValue="2" />

                </div>

                <button className="btn btn-primary" onClick={runSearch}>Search</button>

              </div>

            </div>



           <div className="hero-right">
  <AIAssistant />
  <TransportAnimation />
</div>

          </div>



          <div className="stats-strip" style={{ borderTop: "1px solid rgba(255,255,255,.12)", marginTop: 56 }}>

            <div className="stat" style={{ color: "#fff" }}><b style={{ color: "#fff" }}>142</b><span style={{ color: "#93A0C2" }}>Countries covered</span></div>

            <div className="stat" style={{ color: "#fff" }}><b style={{ color: "#fff" }}>38K+</b><span style={{ color: "#93A0C2" }}>Trips planned</span></div>

            <div className="stat" style={{ color: "#fff" }}><b style={{ color: "#fff" }}>4.8/5</b><span style={{ color: "#93A0C2" }}>Average trip rating</span></div>

            <div className="stat" style={{ color: "#fff" }}><b style={{ color: "#fff" }}>0</b><span style={{ color: "#93A0C2" }}>Spreadsheets required</span></div>

          </div>

        </div>

      </section>



      <AIResultsMount />



      <section className="section" id="destinations">

        <div className="container">

          <div className="section-head">

            <span className="eyebrow">Popular this season</span>

            <h2>Destinations travelers are planning around right now</h2>

            <p>Every card below is a real trip template — tap Book to drop it straight into your dashboard.</p>

          </div>



          {searchInfo && (

            <div className="dest-search-info" style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>

              <span>{searchInfo}</span>

              <button className="btn btn-ghost btn-sm" onClick={clearSearch}>Clear search</button>

            </div>

          )}



          <div className="grid grid-3">

            {filtered.length === 0 ? (

              <div className="empty-state" style={{ gridColumn: "1 / -1" }}>

                <h3>No destinations found</h3>

                <p>Try a different search term, or clear your search to see everything.</p>

              </div>

            ) : (

              filtered.map((d) => (

                <div className="dest-card" key={d.name}>

                  <div className="dest-img" style={{ backgroundImage: `url('${d.img}')` }}>

                    <button

                      className={`dest-save ${favorites.has(d.name) ? "active" : ""}`}

                      aria-label="Save destination"

                      onClick={() => toggleFavorite(d.name)}

                    >

                      ♥

                    </button>

                  </div>

                  <div className="dest-body">

                    <div className="dest-top">

                      <div className="dest-name">{d.name}</div>

                      <div className="dest-rating">★ {d.rating}</div>

                    </div>

                    <div className="dest-desc">{d.desc}</div>

                    <div className="dest-foot">

                      <div className="dest-price">

                        {money(d.price)} <small>/ trip est.</small>

                      </div>

                      <button className="btn btn-teal btn-sm" onClick={() => showToast(`${d.name} saved as your trip template.`)}>

                        Book now

                      </button>

                    </div>

                  </div>

                </div>

              ))

            )}

          </div>

        </div>

      </section>



      {/* Interactive destination map */}
      <section className="section section-alt" id="explore-map">
        <div className="container">
          <TravoraMap />
        </div>
      </section>

      <section className="section section-alt" id="how">

        <div className="container">

          <div className="section-head">

            <span className="eyebrow">How Travora works</span>

            <h2>One plan, four moving parts</h2>

            <p>No plugins, no fifteen open tabs. A trip in Travora carries its budget, packing list, and notes together.</p>

          </div>

          <div className="grid grid-4">

            <div className="feat-card"><span className="tag">Plan</span><h3>Build the itinerary</h3><p>Dates, transport, accommodation and purpose — captured once, referenced everywhere else in the trip.</p></div>

            <div className="feat-card"><span className="tag">Track</span><h3>Budget as you go</h3><p>Log expenses by category and watch remaining budget update live, with a breakdown chart per trip.</p></div>

            <div className="feat-card"><span className="tag">Pack</span><h3>Never forget the charger</h3><p>A categorized packing list with a completion bar, so "did I pack it" stops being a 2am question.</p></div>

            <div className="feat-card"><span className="tag">Remember</span><h3>Keep the story</h3><p>Notes and journal entries stay attached to the trip that made them — searchable later, not lost in Notes app.</p></div>

          </div>

        </div>

      </section>



      <section className="section" id="reviews">

        <div className="container">

          <div className="section-head">

            <span className="eyebrow">From people who used it on real trips</span>

            <h2>What travelers say</h2>

          </div>

          <div className="grid grid-3">

            <div className="quote-card"><p>"I stopped losing my packing list between phone and laptop. It's genuinely just there when I open the trip."</p><div className="quote-who"><img src="https://i.pravatar.cc/80?img=32" alt="" /><div><strong>Meera Nair</strong><span>Bengaluru, IN</span></div></div></div>

            <div className="quote-card"><p>"The budget breakdown caught that I'd double-booked transport costs before I actually paid for it twice."</p><div className="quote-who"><img src="https://i.pravatar.cc/80?img=15" alt="" /><div><strong>Daniel Osei</strong><span>Accra, GH</span></div></div></div>

            <div className="quote-card"><p>"Planned a 3-country trip across three separate trip cards instead of one messy doc. Much easier to hand off to my travel partner."</p><div className="quote-who"><img src="https://i.pravatar.cc/80?img=48" alt="" /><div><strong>Priya Chandran</strong><span>Toronto, CA</span></div></div></div>

          </div>

        </div>

      </section>



      <section className="section section-alt">

        <div className="container flex between center" style={{ flexWrap: "wrap", gap: 24 }}>

          <div>

            <h2 style={{ fontSize: 26 }}>Ready to plan something?</h2>

            <p className="text-muted mt-8">Create a free account — your first trip takes about ninety seconds to set up.</p>

          </div>

          <button className="btn btn-accent" onClick={() => { window.location.href = "/register.html"; }}>

            Create free account

          </button>

        </div>

      </section>



      <footer className="footer" id="contact">

        <div className="container">

          <div className="footer-grid">

            <div>

              <button className="logo" style={{ color: "#fff", background: "none", border: 0, cursor: "pointer" }} onClick={() => scrollTo("top")}>

                Travora<span className="dot">.</span>

              </button>

              <p style={{ color: "#8B96B4", fontSize: 13.5, marginTop: 14, maxWidth: 260, lineHeight: 1.6 }}>

                A trip planner for people who want the plan to hold together after the excitement of booking wears off.

              </p>

              <div className="social-row mt-16">

                <a href="/#contact" aria-label="Twitter">𝕏</a>

                <a href="/#contact" aria-label="Instagram">◎</a>

                <a href="/#contact" aria-label="Facebook">f</a>

              </div>

            </div>



            <div>

              <h4>Product</h4>

              <a href="/#destinations">Destinations</a>

              <a href="/#how">How it works</a>

              <a href="/">Dashboard</a>

              <a href="/">Budget planner</a>

            </div>



            <div>

              <h4>Company</h4>

              <a href="/#contact">About</a>

              <a href="/#contact">Careers</a>

              <a href="/#contact">Contact</a>

              <a href="/#contact">FAQ</a>

            </div>



            <div>

              <h4>Stay in the loop</h4>

              <p style={{ fontSize: 13, color: "#8B96B4" }}>One email a month, real trip ideas only.</p>

              {subscribed ? (

                <div style={{ color: "#0E7C7B", marginTop: 10 }}>Subscribed — welcome aboard.</div>

              ) : (

                <form className="newsletter-form" onSubmit={submitNewsletter}>

                  <input type="email" placeholder="you@email.com" required value={email} onChange={(e) => setEmail(e.target.value)} />

                  <button className="btn btn-teal btn-sm" type="submit">Join</button>

                </form>

              )}

            </div>

          </div>



          <div className="footer-bottom">

            <span>© 2026 Travora. All rights reserved.</span>

            <span>Prices are illustrative demo data.</span>

          </div>

        </div>

      </footer>



      {toast && <div className="toast show"><span className="dot-ok" />{toast}</div>}

    </div>

  );

}
