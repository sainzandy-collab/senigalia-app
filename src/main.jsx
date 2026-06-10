import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft, ArrowRight, Check, ChevronDown, Heart, Menu, Minus,
  Plus, Search, ShoppingBag, SlidersHorizontal, Sparkles, X
} from "lucide-react";
import { categories, fragrances, styleProfiles } from "./data";
import "./styles.css";

const money = value => new Intl.NumberFormat("es-AR", {
  style: "currency", currency: "ARS", maximumFractionDigits: 0
}).format(value);

function useStoredState(key, initial) {
  const [state, setState] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(state)), [key, state]);
  return [state, setState];
}

function Logo({ onClick }) {
  return (
    <button className="logo" onClick={onClick} aria-label="Ir al inicio">
      <span className="logo-mark">S</span>
      <span className="logo-word">SENIGALIA</span>
    </button>
  );
}

function Bottle({ product, large = false }) {
  return (
    <div className={`bottle-scene ${large ? "bottle-large" : ""}`}
      style={{ "--pale": product.palette[0], "--deep": product.palette[1], "--accent": product.accent }}>
      <div className="bottle-shadow" />
      <div className="bottle">
        <div className="bottle-cap" />
        <div className="bottle-neck" />
        <div className="bottle-glass">
          <div className="bottle-liquid" />
          <div className="bottle-label">
            <small>SENIGALIA</small>
            <strong>{product.name}</strong>
            <span>{product.line}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({ page, setPage, query, setQuery, favorites, cart, openCart }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = next => { setPage(next); setMobileOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <>
      <div className="announcement">Envío sin cargo desde $75.000 <span>·</span> 3 cuotas sin interés</div>
      <header className="header">
        <button className="icon-button menu-button" onClick={() => setMobileOpen(true)} aria-label="Abrir menú"><Menu /></button>
        <Logo onClick={() => navigate("home")} />
        <nav className="desktop-nav">
          <button className={page === "catalog" ? "active" : ""} onClick={() => navigate("catalog")}>Fragancias</button>
          <button className={page === "style" ? "active" : ""} onClick={() => navigate("style")}>Encontrá la tuya</button>
          <button className={page === "promos" ? "active" : ""} onClick={() => navigate("promos")}>Promociones</button>
          <button onClick={() => navigate("story")}>La maison</button>
        </nav>
        <div className="header-actions">
          <div className="header-search">
            <Search size={17} />
            <input value={query} onChange={e => { setQuery(e.target.value); if (e.target.value) setPage("catalog"); }} placeholder="Buscar fragancia" />
          </div>
          <button className="icon-button desktop-only" onClick={() => navigate("favorites")} aria-label="Favoritos">
            <Heart /><span className="count">{favorites.length}</span>
          </button>
          <button className="icon-button" onClick={openCart} aria-label="Carrito">
            <ShoppingBag /><span className="count">{cart.reduce((a, i) => a + i.qty, 0)}</span>
          </button>
        </div>
      </header>
      <aside className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        <div className="mobile-nav-head"><Logo onClick={() => navigate("home")} /><button className="icon-button" onClick={() => setMobileOpen(false)}><X /></button></div>
        {["home", "catalog", "style", "promos", "favorites", "story"].map((item, i) => (
          <button key={item} onClick={() => navigate(item)}>
            <span>0{i + 1}</span>{({ home: "Inicio", catalog: "Fragancias", style: "Encontrá la tuya", promos: "Promociones", favorites: "Favoritos", story: "La maison" })[item]}
          </button>
        ))}
      </aside>
      {mobileOpen && <button className="overlay" onClick={() => setMobileOpen(false)} aria-label="Cerrar menú" />}
    </>
  );
}

function ProductCard({ product, isFavorite, toggleFavorite, openProduct, addCart }) {
  return (
    <article className="product-card">
      <button className={`heart-button ${isFavorite ? "selected" : ""}`} onClick={() => toggleFavorite(product.id)} aria-label="Agregar a favoritos">
        <Heart fill={isFavorite ? "currentColor" : "none"} />
      </button>
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <button className="product-visual" onClick={() => openProduct(product)}><Bottle product={product} /></button>
      <div className="product-info">
        <div>
          <span className="eyebrow">{product.line}</span>
          <button className="product-name" onClick={() => openProduct(product)}>{product.name}</button>
          <p>{product.family} · {product.volume}</p>
        </div>
        <strong>{money(product.price)}</strong>
      </div>
      <button className="card-add" onClick={() => addCart(product)}><ShoppingBag size={16} /> Agregar</button>
    </article>
  );
}

function Home({ setPage, openProduct, favorites, toggleFavorite, addCart }) {
  return (
    <main>
      <section className="hero">
        <img src="/assets/senigalia-hero.png" alt="Fragancias Senigalia sobre piedra natural" />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow light">La nueva colección · 2026</span>
          <h1>Tu esencia,<br /><em>sin explicaciones.</em></h1>
          <p>Fragancias creadas para acompañar quién sos. Composiciones memorables, elegidas por instinto.</p>
          <button className="button button-light" onClick={() => setPage("catalog")}>Explorar la colección <ArrowRight size={18} /></button>
        </div>
        <div className="hero-index"><span>01</span><div /><span>03</span></div>
      </section>

      <section className="category-strip">
        {[
          ["Para ella", "Florales, luminosas, inolvidables.", "Mujer"],
          ["Para él", "Carácter, profundidad y elegancia.", "Hombre"],
          ["Sin etiquetas", "Composiciones libres y singulares.", "Unisex"]
        ].map(([title, text, cat], i) => (
          <button key={cat} className={`category-panel category-${i}`} onClick={() => setPage("catalog", cat)}>
            <span className="category-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p><span className="text-link">Descubrir <ArrowRight size={15} /></span>
          </button>
        ))}
      </section>

      <section className="section featured">
        <div className="section-heading">
          <div><span className="eyebrow">Selección de la maison</span><h2>Las que dejan huella</h2></div>
          <button className="text-link dark" onClick={() => setPage("catalog")}>Ver todas <ArrowRight size={16} /></button>
        </div>
        <div className="product-grid">
          {fragrances.slice(0, 4).map(p => <ProductCard key={p.id} product={p} isFavorite={favorites.includes(p.id)} toggleFavorite={toggleFavorite} openProduct={openProduct} addCart={addCart} />)}
        </div>
      </section>

      <section className="discovery">
        <div className="discovery-copy">
          <span className="eyebrow light">Una elección personal</span>
          <h2>¿Cuál es<br /><em>tu fragancia?</em></h2>
          <p>Tu estilo, tus momentos, tu energía. Respondé tres preguntas y encontrá la composición que mejor habla de vos.</p>
          <button className="button button-light" onClick={() => setPage("style")}>Comenzar experiencia <ArrowRight size={18} /></button>
        </div>
        <div className="discovery-art">
          <div className="arch"><Bottle product={fragrances[4]} large /></div>
          <span className="vertical-type">L'ART DU PARFUM</span>
        </div>
      </section>

      <section className="benefits">
        <div><span>01</span><h4>Selección curada</h4><p>Composiciones elegidas por su carácter y calidad.</p></div>
        <div><span>02</span><h4>Asesoramiento real</h4><p>Te ayudamos a encontrar una fragancia muy tuya.</p></div>
        <div><span>03</span><h4>Compra segura</h4><p>Atención directa y envíos a todo el país.</p></div>
      </section>
    </main>
  );
}

function Filters({ filters, setFilters, clear, mobile = false }) {
  const options = {
    family: ["Amaderada", "Aromática", "Cítrica", "Cuero", "Floral", "Gourmand", "Oriental"],
    intensity: ["Suave", "Media", "Alta", "Intensa"],
    duration: ["Media", "Larga", "Muy larga"],
    occasion: ["Día", "Diario", "Noche", "Especial"]
  };
  const labels = { family: "Familia olfativa", intensity: "Intensidad", duration: "Duración", occasion: "Ocasión de uso" };
  return (
    <div className={`filters ${mobile ? "filters-mobile" : ""}`}>
      <div className="filters-head"><h3>Filtrar por</h3><button onClick={clear}>Limpiar</button></div>
      {Object.entries(options).map(([key, values]) => (
        <details key={key} open>
          <summary>{labels[key]}<ChevronDown size={16} /></summary>
          <div className="filter-options">
            {values.map(value => (
              <label key={value}><input type="checkbox" checked={filters[key].includes(value)} onChange={() => setFilters(f => ({ ...f, [key]: f[key].includes(value) ? f[key].filter(x => x !== value) : [...f[key], value] }))} /><span className="custom-check"><Check size={12} /></span>{value}</label>
            ))}
          </div>
        </details>
      ))}
      <details open>
        <summary>Precio <ChevronDown size={16} /></summary>
        <div className="price-range"><span>Hasta {money(filters.price)}</span><input type="range" min="48000" max="80000" step="1000" value={filters.price} onChange={e => setFilters(f => ({ ...f, price: Number(e.target.value) }))} /></div>
      </details>
    </div>
  );
}

function Catalog({ query, setQuery, favorites, toggleFavorite, openProduct, addCart, initialCategory = "Todas" }) {
  const empty = { family: [], intensity: [], duration: [], occasion: [], price: 80000 };
  const [category, setCategory] = useState(initialCategory);
  const [filters, setFilters] = useState(empty);
  const [mobileFilters, setMobileFilters] = useState(false);
  const filtered = useMemo(() => fragrances.filter(p => {
    const search = `${p.name} ${p.family} ${p.line} ${p.notes.salida} ${p.notes.corazon}`.toLowerCase();
    return (!query || search.includes(query.toLowerCase()))
      && (category === "Todas" || p.category.includes(category))
      && (!filters.family.length || filters.family.includes(p.family))
      && (!filters.intensity.length || filters.intensity.includes(p.intensity))
      && (!filters.duration.length || filters.duration.includes(p.durationValue))
      && (!filters.occasion.length || filters.occasion.includes(p.occasion))
      && p.price <= filters.price;
  }), [query, category, filters]);
  return (
    <main className="catalog-page">
      <div className="page-intro">
        <span className="eyebrow">Nuestra colección</span><h1>Fragancias</h1>
        <p>Cada composición guarda una historia. Encontrá la que querés hacer propia.</p>
      </div>
      <div className="category-tabs">
        {categories.map(c => <button key={c} className={category === c ? "active" : ""} onClick={() => setCategory(c)}>{c}</button>)}
      </div>
      <div className="mobile-catalog-tools">
        <div className="mobile-search"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar por nombre o nota" /></div>
        <button onClick={() => setMobileFilters(true)}><SlidersHorizontal size={18} /> Filtros</button>
      </div>
      <div className="catalog-layout">
        <Filters filters={filters} setFilters={setFilters} clear={() => setFilters(empty)} />
        <section className="catalog-results">
          <div className="results-head"><p>{filtered.length} fragancias</p><span>Ordenar: <strong>Destacadas</strong> <ChevronDown size={14} /></span></div>
          {filtered.length ? <div className="product-grid catalog-grid">{filtered.map(p => <ProductCard key={p.id} product={p} isFavorite={favorites.includes(p.id)} toggleFavorite={toggleFavorite} openProduct={openProduct} addCart={addCart} />)}</div>
            : <div className="empty-state"><Sparkles /><h3>No encontramos esa combinación</h3><p>Probá quitando algún filtro o buscando otra nota.</p><button className="button button-dark" onClick={() => { setFilters(empty); setQuery(""); }}>Ver toda la colección</button></div>}
        </section>
      </div>
      {mobileFilters && <><div className="filter-drawer"><div className="drawer-head"><h2>Filtros</h2><button className="icon-button" onClick={() => setMobileFilters(false)}><X /></button></div><Filters filters={filters} setFilters={setFilters} clear={() => setFilters(empty)} mobile /><button className="button button-dark full" onClick={() => setMobileFilters(false)}>Ver {filtered.length} resultados</button></div><button className="overlay" onClick={() => setMobileFilters(false)} /></>}
    </main>
  );
}

function StyleFinder({ openProduct }) {
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState(null);
  const result = choice !== null ? fragrances.find(p => p.id === styleProfiles[choice].match) : null;
  if (step === 2 && result) return (
    <main className="style-result">
      <div className="result-art"><Bottle product={result} large /></div>
      <div className="result-copy"><span className="eyebrow">Tu resultado</span><p className="result-kicker">Tu estilo es</p><h1>{styleProfiles[choice].title}</h1><p>{styleProfiles[choice].text}</p><div className="result-line" /><span className="eyebrow">Tu match Senigalia</span><h2>{result.name}</h2><p>{result.inspiration}</p><button className="button button-dark" onClick={() => openProduct(result)}>Conocer la fragancia <ArrowRight size={18} /></button><button className="restart" onClick={() => { setStep(0); setChoice(null); }}>Volver a empezar</button></div>
    </main>
  );
  return (
    <main className="style-page">
      <div className="style-header"><span className="eyebrow light">El arte de elegir</span><h1>Una fragancia<br />que hable <em>de vos.</em></h1><p>No existen respuestas correctas. Solo sensaciones.</p></div>
      <section className="style-quiz">
        <div className="quiz-progress"><span>0{step + 1}</span><div><i style={{ width: `${(step + 1) * 50}%` }} /></div><span>02</span></div>
        {step === 0 ? <>
          <span className="eyebrow">Primera impresión</span><h2>¿Cómo describirías tu estilo?</h2>
          <div className="style-options">{styleProfiles.map((profile, i) => <button className={choice === i ? "selected" : ""} onClick={() => setChoice(i)} key={profile.title}><span>0{i + 1}</span><h3>{profile.title}</h3><p>{profile.text}</p><ArrowRight /></button>)}</div>
          <button disabled={choice === null} className="button button-dark quiz-next" onClick={() => setStep(1)}>Continuar <ArrowRight size={18} /></button>
        </> : <>
          <span className="eyebrow">El momento</span><h2>¿Cuándo querés usarla?</h2>
          <div className="moment-options">
            {["Todos los días", "Noches especiales", "Cuando quiero destacar"].map((x, i) => <button key={x} onClick={() => { if (i === 1 && choice === 2) setChoice(1); setStep(2); }}><span>0{i + 1}</span><h3>{x}</h3><ArrowRight /></button>)}
          </div>
          <button className="restart" onClick={() => setStep(0)}><ArrowLeft size={15} /> Anterior</button>
        </>}
      </section>
    </main>
  );
}

function Promotions({ setPage }) {
  return (
    <main className="promos-page">
      <div className="page-intro"><span className="eyebrow">Momentos Senigalia</span><h1>Promociones</h1><p>Una invitación a descubrir más, por tiempo limitado.</p></div>
      <section className="promo-hero"><div><span className="eyebrow light">Hasta el 30 de junio</span><h2>Tu segunda esencia,<br /><em>30% menos.</em></h2><p>Combiná dos fragancias de la colección y creá un guardarropa olfativo para cada versión de vos.</p><button className="button button-light" onClick={() => setPage("catalog")}>Elegir fragancias <ArrowRight size={18} /></button></div><div className="promo-bottles"><Bottle product={fragrances[0]} large /><Bottle product={fragrances[1]} large /></div></section>
      <div className="promo-grid"><article><span>01</span><h3>3 cuotas sin interés</h3><p>En toda la tienda, con tarjetas bancarias seleccionadas.</p></article><article><span>02</span><h3>Envío de cortesía</h3><p>En compras superiores a $75.000 a todo el país.</p></article><article><span>03</span><h3>Detalle de regalo</h3><p>Packaging especial y dedicatoria sin cargo.</p></article></div>
    </main>
  );
}

function Story() {
  return <main className="story-page"><div className="story-title"><span className="eyebrow">La maison</span><h1>El perfume como<br /><em>forma de memoria.</em></h1></div><div className="story-image"><img src="/assets/senigalia-hero.png" alt="" /></div><div className="story-copy"><span>Desde 2019</span><h2>Creamos fragancias con carácter, no con reglas.</h2><p>Senigalia nace de una idea simple: una fragancia no debería disfrazarte. Debería revelar algo tuyo. Trabajamos cada composición como un paisaje íntimo, equilibrando materias nobles, contrastes inesperados y una estela que evoluciona con quien la lleva.</p><p>Nuestra colección está pensada para elegir sin etiquetas rígidas. Por instinto, por recuerdo, por el deseo de sentirte de determinada manera.</p></div></main>;
}

function ProductModal({ product, close, isFavorite, toggleFavorite, addCart }) {
  const [tab, setTab] = useState("notas");
  if (!product) return null;
  const whatsapp = `https://wa.me/5491133757448?text=${encodeURIComponent(`Hola Senigalia, quiero consultar por ${product.name}.`)}`;
  return <><div className="product-modal">
    <button className="modal-close icon-button" onClick={close}><X /></button>
    <div className="modal-visual"><Bottle product={product} large /><span className="vertical-type">SENIGALIA · PARFUMS</span></div>
    <div className="modal-content">
      <span className="eyebrow">{product.line}</span><h1>{product.name}</h1><p className="modal-subtitle">{product.family} · {product.gender} · {product.volume}</p><strong className="modal-price">{money(product.price)}</strong>
      <p className="inspiration">{product.inspiration}</p>
      <div className="scent-stats"><div><span>Intensidad</span><strong>{product.intensity}</strong><i><b style={{ width: product.intensity === "Intensa" ? "100%" : product.intensity === "Alta" ? "80%" : product.intensity === "Media" ? "60%" : "35%" }} /></i></div><div><span>Duración</span><strong>{product.duration}</strong><i><b style={{ width: product.duration.includes("12") ? "100%" : product.duration.includes("10") ? "85%" : "60%" }} /></i></div></div>
      <div className="modal-tabs"><button className={tab === "notas" ? "active" : ""} onClick={() => setTab("notas")}>Notas</button><button className={tab === "uso" ? "active" : ""} onClick={() => setTab("uso")}>Cómo usarla</button></div>
      {tab === "notas" ? <div className="notes"><div><span>Salida</span><p>{product.notes.salida}</p></div><div><span>Corazón</span><p>{product.notes.corazon}</p></div><div><span>Fondo</span><p>{product.notes.fondo}</p></div></div> : <p className="use-copy">{product.use}</p>}
      <div className="modal-actions"><button className="button button-dark" onClick={() => addCart(product)}><ShoppingBag size={17} /> Agregar al carrito</button><button className={`favorite-action ${isFavorite ? "selected" : ""}`} onClick={() => toggleFavorite(product.id)}><Heart fill={isFavorite ? "currentColor" : "none"} /></button></div>
      <a className="whatsapp" href={whatsapp} target="_blank" rel="noreferrer">Consultar por WhatsApp <ArrowRight size={16} /></a>
    </div>
  </div><button className="overlay modal-overlay" onClick={close} /></>;
}

function Cart({ open, close, cart, updateQty, removeItem }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return <>{open && <><aside className="cart-drawer"><div className="drawer-head"><div><span className="eyebrow">Tu selección</span><h2>Carrito</h2></div><button className="icon-button" onClick={close}><X /></button></div>
    <div className="cart-items">{cart.length ? cart.map(item => <div className="cart-item" key={item.id}><Bottle product={item} /><div className="cart-item-copy"><span>{item.line}</span><h3>{item.name}</h3><p>{money(item.price)}</p><div className="quantity"><button onClick={() => updateQty(item.id, -1)}><Minus /></button><span>{item.qty}</span><button onClick={() => updateQty(item.id, 1)}><Plus /></button></div></div><button className="remove" onClick={() => removeItem(item.id)}>Quitar</button></div>) : <div className="empty-cart"><ShoppingBag /><h3>Tu carrito está vacío</h3><p>Elegí una fragancia para comenzar.</p></div>}</div>
    {cart.length > 0 && <div className="cart-footer"><div><span>Subtotal</span><strong>{money(total)}</strong></div><p>El envío se calcula al finalizar la compra.</p><a className="button button-dark full" href={`https://wa.me/5491133757448?text=${encodeURIComponent(`Hola Senigalia, quiero hacer este pedido: ${cart.map(i => `${i.qty}x ${i.name}`).join(", ")}. Total ${money(total)}.`)}`} target="_blank" rel="noreferrer">Finalizar por WhatsApp <ArrowRight size={18} /></a></div>}
  </aside><button className="overlay" onClick={close} /></>}</>;
}

function Footer({ setPage }) {
  return <footer><div className="footer-main"><div className="footer-brand"><Logo onClick={() => setPage("home")} /><p>Fragancias que permanecen.</p></div><div><span>Explorar</span><button onClick={() => setPage("catalog")}>Fragancias</button><button onClick={() => setPage("style")}>Encontrá la tuya</button><button onClick={() => setPage("promos")}>Promociones</button></div><div><span>Ayuda</span><button>Envíos y cambios</button><button>Preguntas frecuentes</button><button>Contacto</button></div><div className="newsletter"><span>Notas de la maison</span><p>Novedades, historias y lanzamientos.</p><label><input placeholder="Tu email" type="email" /><button><ArrowRight /></button></label></div></div><div className="footer-bottom"><span>© 2026 Senigalia</span><span>Buenos Aires · Argentina</span><div><button>Instagram</button><button>TikTok</button></div></div></footer>;
}

function App() {
  const [page, rawSetPage] = useState("home");
  const [catalogCategory, setCatalogCategory] = useState("Todas");
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useStoredState("senigalia-favorites", []);
  const [cart, setCart] = useStoredState("senigalia-cart", []);
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const setPage = (next, category = "Todas") => {
    if (next === "catalog") setCatalogCategory(category);
    rawSetPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const toggleFavorite = id => setFavorites(ids => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]);
  const addCart = product => { setCart(items => items.some(i => i.id === product.id) ? items.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) : [...items, { ...product, qty: 1 }]); setCartOpen(true); };
  const updateQty = (id, amount) => setCart(items => items.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + amount) } : i));
  const favoriteProducts = fragrances.filter(p => favorites.includes(p.id));
  return <>
    <Header page={page} setPage={setPage} query={query} setQuery={setQuery} favorites={favorites} cart={cart} openCart={() => setCartOpen(true)} />
    {page === "home" && <Home setPage={setPage} openProduct={setSelected} favorites={favorites} toggleFavorite={toggleFavorite} addCart={addCart} />}
    {page === "catalog" && <Catalog query={query} setQuery={setQuery} favorites={favorites} toggleFavorite={toggleFavorite} openProduct={setSelected} addCart={addCart} initialCategory={catalogCategory} />}
    {page === "style" && <StyleFinder openProduct={setSelected} />}
    {page === "promos" && <Promotions setPage={setPage} />}
    {page === "story" && <Story />}
    {page === "favorites" && <main className="favorites-page"><div className="page-intro"><span className="eyebrow">Tu selección</span><h1>Favoritos</h1><p>Las fragancias que querés volver a encontrar.</p></div>{favoriteProducts.length ? <div className="section product-grid">{favoriteProducts.map(p => <ProductCard key={p.id} product={p} isFavorite toggleFavorite={toggleFavorite} openProduct={setSelected} addCart={addCart} />)}</div> : <div className="empty-state"><Heart /><h3>Todavía no guardaste fragancias</h3><p>Marcá el corazón de las que te inspiren.</p><button className="button button-dark" onClick={() => setPage("catalog")}>Explorar colección</button></div>}</main>}
    <Footer setPage={setPage} />
    <ProductModal product={selected} close={() => setSelected(null)} isFavorite={selected && favorites.includes(selected.id)} toggleFavorite={toggleFavorite} addCart={addCart} />
    <Cart open={cartOpen} close={() => setCartOpen(false)} cart={cart} updateQty={updateQty} removeItem={id => setCart(c => c.filter(i => i.id !== id))} />
  </>;
}

createRoot(document.getElementById("root")).render(<App />);
