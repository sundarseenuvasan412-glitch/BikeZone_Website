import { useEffect, useMemo, useState } from "react";

const bikes = [
  { id: "r15", name: "Yamaha R15 V4", brand: "Yamaha", type: "Sports Bikes", price: 182000, cc: 155, mileage: "45 kmpl", speed: "140 km/h", colors: ["Racing Blue", "Redline", "Dark Knight"], badge: "Popular", badgeClass: "red", power: "18.4 PS", weight: "141 kg", image: "https://mc.bajajfinserv.in/media/catalog/product/y/a/yamahar15v4intensitywhite_base_1__1.jpeg" },
  { id: "duke", name: "KTM Duke 390", brand: "KTM", type: "Street Bikes", price: 299000, cc: 399, mileage: "28 kmpl", speed: "167 km/h", colors: ["Atlantic Blue", "Electronic Orange"], badge: "Trending", badgeClass: "orange", power: "46 PS", weight: "168 kg", image: "https://i.pinimg.com/736x/87/72/7d/87727d368296777919c0cc6b0467fb6c.jpg" },
  { id: "classic", name: "Royal Enfield Classic 350", brand: "Royal Enfield", type: "Cruiser Bikes", price: 199000, cc: 349, mileage: "35 kmpl", speed: "114 km/h", colors: ["Stealth Black", "Emerald", "Gun Grey"], badge: "Best Seller", badgeClass: "green", power: "20.2 PS", weight: "195 kg", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM2aKBjiKuPhOnvMMvAIuXH0ZbWAEMB9LeDw89QNWTYA&s=10" },
  { id: "sp125", name: "Honda SP 125", brand: "Honda", type: "Street Bikes", price: 117000, cc: 124, mileage: "60 kmpl", speed: "100 km/h", colors: ["Imperial Red", "Matte Black"], badge: "New arrival", badgeClass: "red", power: "10.8 PS", weight: "116 kg", image: "https://mc.bajajfinserv.in/media/catalog/product/h/o/hondasp125discblack_additional1.jpeg" },
  { id: "adv", name: "BMW G 310 GS", brand: "BMW", type: "Adventure Bikes", price: 310000, cc: 313, mileage: "29 kmpl", speed: "143 km/h", colors: ["Rallye Style", "Cosmic Black"], badge: "Adventure", badgeClass: "orange", power: "34 PS", weight: "175 kg", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM2LJ_H9ApryhjJ4aXk-YGpLtROWX4BRxSXv56zx_Y0mRwFO1d8E6NTyc&s=10" },
  { id: "meteor", name: "Royal Enfield Meteor 350", brand: "Royal Enfield", type: "Cruiser Bikes", price: 205000, cc: 349, mileage: "36 kmpl", speed: "120 km/h", colors: ["Fireball Red", "Supernova Blue"], badge: "Touring pick", badgeClass: "green", power: "20.2 PS", weight: "191 kg", image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/1/versions/royalenfield-meteor-350-fireball1757944044825.jpg?q=80" },
  { id: "vespa", name: "Vespa SXL 150", brand: "Vespa", type: "Scooters", price: 145000, cc: 149, mileage: "40 kmpl", speed: "95 km/h", colors: ["Rosso Red", "Pearl White"], badge: "City style", badgeClass: "orange", power: "10.3 PS", weight: "115 kg", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgG5S9A6wIWJjqWCkoWSfzcLZAvvUnpQpS4nHjVnmN2mOanyKjohmui4A&s=10" },
  { id: "ninja", name: "Kawasaki Ninja 300", brand: "Kawasaki", type: "Sports Bikes", price: 343000, cc: 296, mileage: "30 kmpl", speed: "182 km/h", colors: ["Lime Green", "Metallic Black"], badge: "Performance", badgeClass: "red", power: "39 PS", weight: "179 kg", image: "https://cdn.bikedekho.com/processedimages/kawasaki/kawasaki-ninja/source/kawasaki-ninja69706ef0ccc17.jpg" },
  { id: "rx100", name: "Yamaha RX 100", brand: "Yamaha", type: "Street Bikes", price: 100000, cc: 98, mileage: "40 kmpl", speed: "100 km/h", colors: ["Cherry Red", "Black", "Silver"], badge: "Classic", badgeClass: "orange", power: "11 PS", weight: "103 kg", image: "https://cdn.bikedekho.com/processedimages/yamaha/yamaha-rx-100/640X309/yamaha-rx-1006981ed798320f.jpg" },
  { id: "hunter350", name: "Royal Enfield Hunter 350", brand: "Royal Enfield", type: "Street Bikes", price: 175000, cc: 349, mileage: "36 kmpl", speed: "114 km/h", colors: ["Rebel Red", "Dapper Grey", "Factory Black"], badge: "City favorite", badgeClass: "green", power: "20.2 PS", weight: "181 kg", image: "https://cdn.motor1.com/images/mgl/NGK3o2/s1/royal-enfield-hunter-350---old-joliet-prison.jpg" },
];

const categories = ["Sports Bikes", "Street Bikes", "Cruiser Bikes", "Adventure Bikes", "Scooters"];
const imageUrl = (id, width = 900) => id.startsWith("http") ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const money = (amount) => `₹${amount.toLocaleString("en-IN")}`;

function App() {
  const [route, setRoute] = useState(window.location.hash.slice(1) || "/");
  const [search, setSearch] = useState("");
  const [compare, setCompare] = useState([]);
  const [notice, setNotice] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const updateRoute = () => setRoute(window.location.hash.slice(1) || "/");
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 3400);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const navigate = (path) => { window.location.hash = path; window.scrollTo({ top: 0, behavior: "smooth" }); };
  const showNotice = (message) => setNotice(message);
  const detailMatch = route.match(/^\/bike\/([^/]+)/);
  const selectedBike = detailMatch ? bikes.find((bike) => bike.id === detailMatch[1]) : null;
  const currentPage = route.split("?")[0].split("/")[1] || "home";

  const toggleCompare = (bike) => {
    setCompare((current) => {
      if (current.some((item) => item.id === bike.id)) return current.filter((item) => item.id !== bike.id);
      if (current.length >= 2) {
        showNotice("Compare up to two bikes at a time. Remove one to add another.");
        return current;
      }
      return [...current, bike];
    });
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#/" aria-label="BikeZone home"><span className="brand-mark">BZ</span><span>Bike<span className="accent">Zone</span></span></a>
        <nav className="main-nav" aria-label="Main navigation">
          {[["Home", "/"], ["Bikes", "/bikes"], ["Compare", "/compare"], ["About", "/about"], ["Test Ride", "/test-ride"], ["Contact", "/contact"]].map(([label, path]) => (
            <a key={label} className={currentPage === (path === "/" ? "home" : path.slice(1)) ? "active" : ""} href={`#${path}`}>{label}{label === "Bikes" && <span className="nav-chevron">⌄</span>}</a>
          ))}
        </nav>
        <div className="header-actions">
          <label className="header-search"><span aria-hidden="true">⌕</span><input aria-label="Search bikes" placeholder="Search bikes..." value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => event.key === "Enter" && navigate("/bikes")} /><button aria-label="Search" onClick={() => navigate("/bikes")}>↵</button></label>
          <a className="button button-red header-book" href="#/test-ride"><span>▣</span> Book Now</a>
          <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={mobileMenu} onClick={() => setMobileMenu((open) => !open)}>{mobileMenu ? "×" : "☰"}</button>
        </div>
      </header>
      {mobileMenu && <nav className="mobile-nav" aria-label="Mobile navigation">{[["Home", "/"], ["Bikes", "/bikes"], ["Compare", "/compare"], ["About", "/about"], ["Test Ride", "/test-ride"], ["Contact", "/contact"]].map(([label, path]) => <a key={label} href={`#${path}`} onClick={() => setMobileMenu(false)}>{label}<span>→</span></a>)}</nav>}

      <main>
        {(!selectedBike && currentPage === "home") && <Home navigate={navigate} />}
        {(!selectedBike && currentPage === "bikes") && <BikesPage key={route} search={search} setSearch={setSearch} navigate={navigate} compare={compare} toggleCompare={toggleCompare} />}
        {selectedBike && <DetailsPage bike={selectedBike} navigate={navigate} compare={compare} toggleCompare={toggleCompare} />}
        {(!selectedBike && currentPage === "compare") && <ComparePage compare={compare} toggleCompare={toggleCompare} navigate={navigate} />}
        {(!selectedBike && currentPage === "test-ride") && <TestRidePage key={route} showNotice={showNotice} />}
        {(!selectedBike && currentPage === "about") && <AboutPage navigate={navigate} />}
        {(!selectedBike && currentPage === "contact") && <ContactPage showNotice={showNotice} />}
        {!selectedBike && !["home", "bikes", "compare", "test-ride", "about", "contact"].includes(currentPage) && <Home navigate={navigate} />}
      </main>

      <footer className="site-footer">
        <a className="brand" href="#/"><span className="brand-mark">BZ</span><span>Bike<span className="accent">Zone</span></span></a>
        <p>Find your ride. Feel the road.</p>
        <div className="footer-links"><a href="#/bikes">Explore bikes</a><a href="#/about">Our story</a><a href="#/contact">Get in touch</a></div>
        <small>© 2026 BikeZone Motors. Ride safe, ride free.</small>
      </footer>
      {compare.length > 0 && currentPage !== "compare" && <button className="compare-float" onClick={() => navigate("/compare")}>⇄ Compare ({compare.length}/2) <span>→</span></button>}
      {notice && <div role="status" className="toast">{notice}</div>}
    </div>
  );
}

function Home({ navigate }) {
  return <>
    <section className="hero">
      <div className="hero-image" />
      <div className="hero-content">
        <div className="eyebrow">WELCOME TO BIKEZONE <i /></div>
        <h1>Find Your<br />Perfect <span>Ride.</span> Experience the Freedom.</h1>
        <p>Discover premium motorcycles built for performance, comfort and adventure.<br className="desktop-break" />  Explore your dream bike today.</p>
        <div className="hero-buttons"><button className="button button-red" onClick={() => navigate("/bikes")}>Explore Bikes <b>→</b></button><button className="button button-ghost" onClick={() => navigate("/about")}><span className="play">▶</span> Our Story</button></div>
        <div className="hero-dots"><b /><i /><i /><i /></div>
      </div>
      <button className="hero-arrow left" aria-label="Previous featured bike" onClick={() => navigate("/bikes")}>‹</button><button className="hero-arrow right" aria-label="Next featured bike" onClick={() => navigate("/bikes")}>›</button>
    </section>

    <section className="category-rail" aria-label="Browse bike categories">
      {categories.map((category, index) => <a href={`#/bikes?category=${encodeURIComponent(category)}`} key={category}><span className="category-icon">{["🏍", "🏍", "♧", "🏍", "🛵"][index]}</span><span>{category}</span></a>)}
      <a className="category-all" href="#/bikes">View All Bikes <b>→</b></a>
    </section>

    <section className="section featured-section">
      <div className="section-heading"><div><h2>Featured <span>Bikes</span></h2><p>Discover our most popular bikes</p></div><a className="button button-outline" href="#/bikes">View All Bikes <b>→</b></a></div>
      <div className="bike-grid home-grid">{bikes.slice(0, 4).map((bike) => <BikeCard key={bike.id} bike={bike} />)}</div>
    </section>
    <section className="section featured-section latest-section">
      <div className="section-heading"><div><h2>Latest <span>Arrivals</span></h2><p>Fresh picks for your next adventure</p></div><a className="button button-outline" href="#/bikes">Explore Collection <b>→</b></a></div>
      <div className="bike-grid home-grid">{bikes.slice(4, 8).map((bike) => <BikeCard key={bike.id} bike={bike} />)}</div>
    </section>

    <section className="promo-grid">
      <div className="promo-ride"><img src={imageUrl("photo-1558981806-ec527fa84c39", 1000)} alt="Rider heading out at dusk" /><div><h2>Take a<br /><span>Test Ride</span></h2><p>Feel the Power Yourself</p><a className="button button-red" href="#/test-ride">Book Test Ride <b>→</b></a></div></div>
      <div className="promo-trust"><div className="trust-list"><p><b>◇</b><span><strong>Trusted Dealer</strong><small>100% Genuine Bikes</small></span></p><p><b>⚒</b><span><strong>Expert Service</strong><small>Always With You</small></span></p><p><b>☏</b><span><strong>24/7 Support</strong><small>We're Here to Help</small></span></p></div><div className="promo-dream"><span>YOUR NEXT CHAPTER</span><h2>Drive Your<br />Dream <em>Today</em></h2><a className="button button-red" href="#/contact">Contact Us <b>→</b></a></div></div>
    </section>
    <section className="home-bottom"><p><span>01</span> Carefully selected machines. <span>02</span> Expert advice from real riders. <span>03</span> Your journey starts here.</p></section>
  </>;
}

function BikeCard({ bike, onCompare, isCompared = false }) {
  return <article className="bike-card">
    <a className="bike-photo" href={`#/bike/${bike.id}`}><img src={imageUrl(bike.image, 800)} alt={bike.name} loading="lazy" /><span className={`bike-badge ${bike.badgeClass}`}>{bike.badge}</span><span className="photo-arrow">↗</span></a>
    <div className="bike-card-info"><a href={`#/bike/${bike.id}`}><strong>{bike.name}</strong></a><span>{bike.brand} <i>·</i> {bike.cc} cc</span><b className="bike-price">{money(bike.price)}<small> onwards</small></b></div>
    {onCompare && <button className={`compare-select ${isCompared ? "selected" : ""}`} onClick={() => onCompare(bike)}>{isCompared ? "✓ Added to compare" : "+ Compare"}</button>}
  </article>;
}

function BikesPage({ search, setSearch, navigate, compare, toggleCompare }) {
  const query = window.location.hash.includes("?") ? decodeURIComponent(window.location.hash.split("category=")[1] || "") : "";
  const [category, setCategory] = useState(categories.includes(query) ? query : "All Bikes");
  const [brand, setBrand] = useState("All brands");
  const [maxPrice, setMaxPrice] = useState("500000");
  const [sort, setSort] = useState("Featured");
  const filtered = useMemo(() => bikes.filter((bike) => {
    const matchesText = `${bike.name} ${bike.brand} ${bike.type}`.toLowerCase().includes(search.toLowerCase());
    return matchesText && (category === "All Bikes" || bike.type === category) && (brand === "All brands" || bike.brand === brand) && bike.price <= Number(maxPrice);
  }).sort((a, b) => sort === "Price: low to high" ? a.price - b.price : sort === "Price: high to low" ? b.price - a.price : 0), [search, category, brand, maxPrice, sort]);
  return <div className="page-wrap">
    <PageIntro eyebrow="EXPLORE OUR COLLECTION" title={<>Discover Your Next<br /><span>Dream Ride.</span></>} text="Explore premium motorcycles from leading brands. Compare specifications, discover features and find the perfect bike for your lifestyle." />
    <div className="collection-layout">
      <aside className="filters">      <div className="filter-title"><h3>Filter bikes</h3><button onClick={() => { setCategory("All Bikes"); setBrand("All brands"); setMaxPrice("500000"); setSearch(""); setSort("Featured"); }}>Reset</button></div>
        <label className="filter-label">Search<input className="filter-input" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Model or brand..." /></label>
        <div className="filter-group"><h4>Category</h4>{["All Bikes", ...categories].map((item) => <button key={item} className={category === item ? "filter-choice chosen" : "filter-choice"} onClick={() => setCategory(item)}><span>{item}</span><i>{item === "All Bikes" ? bikes.length : bikes.filter((bike) => bike.type === item).length}</i></button>)}</div>
        <label className="filter-label">Brand<select value={brand} onChange={(event) => setBrand(event.target.value)}><option>All brands</option>{[...new Set(bikes.map((bike) => bike.brand))].map((item) => <option key={item}>{item}</option>)}</select></label>
        <div className="filter-group price-filter"><h4>Maximum price</h4><input type="range" min="100000" max="500000" step="10000" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} /><div><span>₹1 lakh</span><strong>{money(Number(maxPrice))}</strong></div></div>
        <button className="button button-red full-button" onClick={() => navigate("/compare")}>⇄ Compare bikes</button>
      </aside>
      <section className="collection-results"><div className="results-top"><span><strong>{filtered.length}</strong> bikes to explore</span><label>Sort by <select value={sort} onChange={(event) => setSort(event.target.value)}><option>Featured</option><option>Price: low to high</option><option>Price: high to low</option></select></label></div>
        {filtered.length ? <div className="bike-grid">{filtered.map((bike) => <BikeCard key={bike.id} bike={bike} onCompare={toggleCompare} isCompared={compare.some((item) => item.id === bike.id)} />)}</div> : <div className="empty-state"><span>⌕</span><h3>No bikes found</h3><p>Try changing your search or filters to find your ride.</p></div>}
      </section>
    </div>
  </div>;
}

function DetailsPage({ bike, navigate, compare, toggleCompare }) {
  const [activeImage, setActiveImage] = useState(0);
  const images = bike.id === "r15"
    ? [
        bike.image,
        "https://imgd.aeplcdn.com/1280x720/n/cw/ec/209893/r15-right-front-three-quarter.jpeg?isig=0",
        "https://imgd.aeplcdn.com/664x374/n/bw/models/colors/yamaha-select-model-metallic-red-1704802630538.png?q=80",
      ]
    : bike.id === "duke"
      ? [
          bike.image,
          "https://i.pinimg.com/1200x/c0/17/36/c01736f45cc4826e75613722c2f29d0a.jpg",
          "https://feeds.abplive.com/onecms/images/uploaded-images/2023/09/11/d27cccec44a29411ff24a772b13b22ca1694409722210272_original.jpg",
        ]
    : bike.id === "classic"
      ? [
          bike.image,
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxD6-RSiFVuTNrvOMz0NtXLHr0kP36g2Q7973WP-EwXNQDux1QTe3qBEY2&s=10",
          "https://www.webbikeworld.com/wp-content/uploads/2023/06/2023_Royal_Enfield_Classic_350_16.jpg",
        ]
    : bike.id === "adv"
      ? [
          bike.image,
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReW-P8pk_y_dncZE8GIDMN7iljGDvKY3oVbrKjgijbvWh20hWzV9Wlp3xF&s=10",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGVfZhYBSDyDT-hfbG0p5jaukk0eR2zfOzoaO76tVTyQ9nqvMZaVLUmPA&s=10",
        ]
    : bike.id === "sp125"
      ? [
          bike.image,
          "https://imgd.aeplcdn.com/642x361/n/cw/ec/145249/honda-sp-125-right-front-three-quarter1.jpeg?isig=0&q=75",
          "https://5.imimg.com/data5/SELLER/Default/2023/5/304900862/GT/XZ/RZ/27872283/honda-sp-125-motorcycles.jpg",
        ]
    : bike.id === "meteor"
      ? [
          bike.image,
          "https://cdn-s3.autocarindia.com/RoyalEnfield/Meteor-350/_DSC8720.JPG?w=728&q=75&fm=auto",
          "https://krazyhorse.co.uk/cdn/shop/files/royal-enfield-meteor-350-supernova-brown-right-profile_2000x.jpg?v=1729759223",
        ]
    : bike.id === "vespa"
      ? [
          bike.image,
          "https://images.jdmagicbox.com/quickquotes/images_main/sxl-150-fl-abs-bs6-matt-yellow-190555548-w1eug7bi.jpg",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSJHonRNu1JIY2juPgLB7pS9EdCZQJjBtVjEKOgsBrvM3mbJeQaS6ke1c&s=10",
        ]
    : bike.id === "rx100"
      ? [
          bike.image,
          "https://images.tractorjunction.com/1_rx_100_5855d3b4b4.png?format=webp&quality=40",
          "https://ic4.maxabout.us/autos/tw_india/N/2021/1/new-yamaha-rx-100.jpg",
        ]
    : bike.id === "hunter350"
      ? [
          bike.image,
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo34jQlBVEddEkV3lm78zCoS2DCbliuUoltYl-v2WMDET4Bsp99c_6hJFy&s=10",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9atAhLrCxsmOAW57Gj7C1g2Nwl4UxtR95gKwwtEAJVonDZwpOS2n9FTG4&s=10",
        ]
    : bike.id === "ninja"
      ? [
          bike.image,
          "https://media.zigcdn.com/media/content/2018/Jul/2018-kawasaki-ninja-300-abs-localised-for-india-2.jpg?tr=w-1200",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsID6zQKJPqI4ZkoUkd8hw-KJoQW1zYyGOYnbjLnWxEHn-dbj1z3i7Dj-d&s=10",
        ]
    : [bike.image, "photo-1558981403-c5f9899a28bc", "photo-1558981806-ec527fa84c39"];
  return <div className="page-wrap detail-page">
    <div className="breadcrumbs"><a href="#/">Home</a><span>/</span><a href="#/bikes">Bikes</a><span>/</span><strong>{bike.name}</strong></div>
    <div className="detail-layout"><div className="detail-gallery"><div className="detail-main-image"><img src={imageUrl(images[activeImage], 1200)} alt={`${bike.name} view ${activeImage + 1}`} /><span className={`bike-badge ${bike.badgeClass}`}>{bike.badge}</span></div><div className="thumb-row">{images.map((image, index) => <button key={`${image}-${index}`} className={activeImage === index ? "thumb active" : "thumb"} onClick={() => setActiveImage(index)}><img src={imageUrl(image, 240)} alt={`${bike.name} thumbnail ${index + 1}`} /></button>)}</div></div>
      <div className="detail-copy"><span className="eyebrow">{bike.brand.toUpperCase()} <i>·</i> {bike.type.toUpperCase()}</span><h1>{bike.name}</h1><p className="detail-price">{money(bike.price)} <small>ex-showroom</small></p><p className="detail-desc">Made for riders who want every journey to feel like an occasion. Meet the {bike.name} — engineered for an unforgettable ride.</p>
        <div className="spec-highlights"><div><strong>{bike.cc}<small>cc</small></strong><span>Engine</span></div><div><strong>{bike.mileage}</strong><span>Mileage</span></div><div><strong>{bike.speed}</strong><span>Top speed</span></div></div>
        <div className="color-choice"><h3>Available colors</h3><div>{bike.colors.map((color, i) => <span key={color} title={color} className={`swatch swatch-${i}`} />)}<small>{bike.colors.join("  ·  ")}</small></div></div>
        <div className="detail-actions"><button className="button button-red" onClick={() => navigate(`/test-ride?bike=${bike.id}`)}>Book Test Ride <b>→</b></button><button className="button button-outline" onClick={() => toggleCompare(bike)}>{compare.some((item) => item.id === bike.id) ? "✓ Added" : "⇄ Compare"}</button></div>
      </div></div>
    <section className="spec-table-section"><div className="section-heading"><div><h2>Built to <span>perform.</span></h2><p>The details that make the difference.</p></div></div><div className="spec-table">{[["Engine displacement", `${bike.cc} cc`], ["Maximum power", bike.power], ["Mileage", bike.mileage], ["Top speed", bike.speed], ["Kerb weight", bike.weight], ["Category", bike.type]].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></section>
  </div>;
}

function ComparePage({ compare, toggleCompare, navigate }) {
  const rows = [["Price", (bike) => money(bike.price)], ["Engine", (bike) => `${bike.cc} cc`], ["Mileage", (bike) => bike.mileage], ["Top speed", (bike) => bike.speed], ["Maximum power", (bike) => bike.power], ["Kerb weight", (bike) => bike.weight], ["Category", (bike) => bike.type]];
  return <div className="page-wrap">
    <PageIntro eyebrow="BIKE COMPARISON" title={<>Compare Bikes. <br /><span>Choose Better.</span></>} text="Compare performance, specifications, mileage" />
    {compare.length === 0 ? <div className="empty-state compare-empty"><span>⇄</span><h3>Your comparison starts here</h3><p>Add up to two bikes to see how they stack up.</p><button className="button button-red" onClick={() => navigate("/bikes")}>Explore Bikes <b>→</b></button></div> : <>
      <div className="compare-table"><div className="compare-row compare-header"><div className="compare-label">Compare specs</div>{compare.map((bike) => <div className="compare-bike-head" key={bike.id}><button className="remove-compare" onClick={() => toggleCompare(bike)} aria-label={`Remove ${bike.name}`}>×</button><img src={imageUrl(bike.image, 500)} alt={bike.name} /><span>{bike.brand}</span><h3>{bike.name}</h3><strong>{money(bike.price)}</strong></div>)}{compare.length < 2 && <button className="add-compare" onClick={() => navigate("/bikes")}><span>＋</span>Add another bike</button>}</div>
      {rows.map(([label, value]) => <div className="compare-row" key={label}><div className="compare-label">{label}</div>{compare.map((bike) => <div className="compare-value" key={bike.id}>{value(bike)}</div>)}{compare.length < 2 && <div className="compare-value muted">—</div>}</div>)}
    </div></>}
    <div className="compare-bottom"><p>Still deciding? Take your favorite for a spin.</p><button className="button button-outline" onClick={() => navigate("/test-ride")}>Book a Test Ride →</button></div>
  </div>;
}

function PageIntro({ eyebrow, title, text }) {
  return <div className="page-intro"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1></div><p>{text}</p></div>;
}

function TestRidePage({ showNotice }) {
  const [submitted, setSubmitted] = useState(false);
  const initialBike = new URLSearchParams(window.location.hash.split("?")[1] || "").get("bike") || "";
  const submit = (event) => { event.preventDefault(); setSubmitted(true); showNotice("Your test ride request is in. Our team will be in touch soon."); };
  return <div className="form-page"><div className="form-side"><span className="eyebrow">BOOK YOUR EXPERIENCE</span><h1><br /> <span>Your Dream Bike Is Just One Ride Away.</span></h1><p>Experience the performance, comfort and power of your favorite motorcycle. Book a test ride and discover your perfect match.</p><div className="form-perks"><p>✦ &nbsp; Flexible Test Ride Scheduling.</p><p>✦ &nbsp; Explore Your Favorite Models.</p><p>✦ &nbsp;Quick Booking Confirmation.</p></div></div>
    <form className="form-card" onSubmit={submit}><span className="eyebrow">BOOK YOUR TEST RIDE</span><h2>{submitted ? "You're on your way." : "Let's get you riding."}</h2><p>{submitted ? "Thanks for choosing BikeZone. We'll call to confirm your preferred time." : "Fill in your details and we'll arrange the perfect ride."}</p>
      <div className="form-row"><label>Your name<input required name="name" placeholder="e.g. Alex Morgan" /></label><label>Mobile number<input required name="mobile" type="tel" pattern="[0-9]{8,16}" placeholder="9876543210" /></label></div>
      <label>Email address<input required name="email" type="email" placeholder="you@example.com" /></label>
      <div className="form-row"><label>Choose your bike<select required defaultValue={initialBike}><option value="" disabled>Select a model</option>{bikes.map((bike) => <option key={bike.id} value={bike.id}>{bike.name}</option>)}</select></label><label>Preferred date<input required name="date" type="date" min={new Date().toISOString().slice(0, 10)} /></label></div>
      <label className="checkbox-line"><input required type="checkbox" /> I agree to be contacted about my test ride.</label>
      <button className="button button-red full-button" type="submit">{submitted ? "Request another ride" : "Confirm Test Ride"} <b>→</b></button><small className="form-footnote">Your details stay private. We never share your information.</small>
    </form></div>;
}

function AboutPage({ navigate }) {
  return <div className="page-wrap">
    <PageIntro eyebrow="ABOUT BIKEZONE " title={<>Your Journey.<br /><span>Our Passion.</span></>} text="Discover a better way to explore motorcycles. From choosing your dream bike to comparing specifications, we're here to make every ride special." />
    <div className="about-feature"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM-f0yihc9j4CX2H-kOI-zR66-7im9QVLzPRD29YOPDZhDW6irQ9gGUbaF&s=10" alt="A motorcycle ready for the open road" /><div><span className="eyebrow">OUR STORY</span><h2>Good bikes.<br />Good people.<br /><em>Great journeys.</em></h2><p>BikeZone is a motorcycle discovery platform designed to help riders find their perfect bike. Explore different brands, compare specifications, discover the latest models and book your test ride — all in one place.</p><button className="button button-red" onClick={() => navigate("/contact")}>Meet the team <b>→</b></button></div></div>
    <div className="stat-grid"><div><strong>15<span>+</span></strong><p>Years on the road</p></div><div><strong>25<span>k</span></strong><p>Happy riders</p></div><div><strong>12</strong><p>Trusted brands</p></div><div><strong>4.9<span>★</span></strong><p>Rider satisfaction</p></div></div>
    <section className="brands-section"><span className="eyebrow">THE BRANDS WE RIDE WITH</span><div className="brand-list"><span>YAMAHA</span><span>KTM</span><span>ROYAL ENFIELD</span><span>HONDA</span><span>BMW MOTORRAD</span></div></section>
    <section className="review-section"><span className="eyebrow">KIND WORDS, REAL RIDERS</span><h2>Don't just take <span>our word for it.</span></h2><div className="review-grid"><blockquote>“The team understood exactly what I wanted. I was on my new bike two days later.”<footer>— Arjun M. <span>★★★★★</span></footer></blockquote><blockquote>“No hard sell, just honest advice and a brilliant test ride. Couldn't recommend them more.”<footer>— Priya K. <span>★★★★★</span></footer></blockquote><blockquote>“My first big bike purchase felt easy. BikeZone made the whole experience special.”<footer>— Rahul S. <span>★★★★★</span></footer></blockquote></div></section>
  </div>;
}

function ContactPage({ showNotice }) {
  const submit = (event) => { event.preventDefault(); event.currentTarget.reset(); showNotice("Thanks for reaching out. We'll get back to you shortly."); };
  return <div className="page-wrap">
    <PageIntro eyebrow="WE'RE HERE FOR THE RIDE" title={<>Let's talk<br /><span>two wheels.</span></>} text="Questions about a bike, a service, or just want to say hello? Our team is always happy to help." />
    <div className="contact-layout"><div className="contact-info"><div><span className="contact-icon">⌖</span><div><h3>Come say hello</h3><p>BikeZone Motors<br />42, Gandhi Road, Panruti<br />Cuddalore,Tamil Nadu 607106</p></div></div><div><span className="contact-icon">☎</span><div><h3>Give us a call</h3><p>+91 8072235780<br />Mon–Sat, 9:30 am–7:00 pm</p></div></div><div><span className="contact-icon">✉</span><div><h3>Drop us a line</h3><p>sundarseenu@gmail.com<br />We usually reply within one business day.</p></div></div>    <div className="map-panel"><iframe title="BikeZone showroom on Google Maps" src="https://maps.google.com/maps?q=MG%20Road%20Indiranagar%20Bengaluru&t=&z=14&ie=UTF8&iwloc=&output=embed" loading="lazy" /><div className="map-grid" /><span className="map-pin">⌖</span><div className="map-caption"><strong>BikeZone Motors</strong><small>42, MG Road, Bengaluru</small></div><a href="https://maps.google.com/?q=MG+Road+Indiranagar+Bengaluru" target="_blank" rel="noreferrer">Open in Google Maps ↗</a></div></div>
      <form className="contact-form" onSubmit={submit}><span className="eyebrow">SEND A MESSAGE</span><h2>How can we help?</h2><p>Leave us a note and we'll get back to you as soon as we can.</p><div className="form-row"><label>Your name<input required placeholder="Your name" /></label><label>Email address<input required type="email" placeholder="you@example.com" /></label></div><label>What can we help with?<select defaultValue="Bike enquiry"><option>Bike enquiry</option><option>Test ride</option><option>Service & support</option><option>Something else</option></select></label><label>Your message<textarea required rows="5" placeholder="Tell us a little more..." /></label><button className="button button-red" type="submit">Send message <b>→</b></button></form></div>
  </div>;
}

export default App;
