import { useState } from "react";
import "./App.css";

const nama = "Akram Surya Alfarras";
const pekerjaan = "Full Stack Developer";
const tanggalLahir = new Date("2004-10-11");

const filmFavorit = [
  {
    id: 1,
    judul: "Interstellar",
    tahun: 2014,
    genre: "Sci-Fi / Drama",
    rating: "9.2",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    warna: "#E8A838",
  },
  {
    id: 2,
    judul: "The Dark Knight",
    tahun: 2008,
    genre: "Action / Crime",
    rating: "9.0",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    warna: "#4FC3F7",
  },
  {
    id: 3,
    judul: "Inception",
    tahun: 2010,
    genre: "Sci-Fi / Thriller",
    rating: "8.8",
    poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    warna: "#CE93D8",
  },
  {
    id: 4,
    judul: "Parasite",
    tahun: 2019,
    genre: "Thriller / Drama",
    rating: "8.6",
    poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    warna: "#A5D6A7",
  },
  {
    id: 5,
    judul: "Whiplash",
    tahun: 2014,
    genre: "Drama / Music",
    rating: "8.5",
    poster: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    warna: "#FFAB91",
  },
];

function getZodiac(date) {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const zodiakData = [
    { sign: "Capricorn",   symbol: "♑", emoji: "🐐", range: "22 Des – 19 Jan", element: "Bumi",  dates: [[12,22],[1,19]] },
    { sign: "Aquarius",    symbol: "♒", emoji: "🏺", range: "20 Jan – 18 Feb", element: "Udara", dates: [[1,20],[2,18]] },
    { sign: "Pisces",      symbol: "♓", emoji: "🐟", range: "19 Feb – 20 Mar", element: "Air",   dates: [[2,19],[3,20]] },
    { sign: "Aries",       symbol: "♈", emoji: "🐏", range: "21 Mar – 19 Apr", element: "Api",   dates: [[3,21],[4,19]] },
    { sign: "Taurus",      symbol: "♉", emoji: "🐂", range: "20 Apr – 20 Mei", element: "Bumi",  dates: [[4,20],[5,20]] },
    { sign: "Gemini",      symbol: "♊", emoji: "👯", range: "21 Mei – 20 Jun", element: "Udara", dates: [[5,21],[6,20]] },
    { sign: "Cancer",      symbol: "♋", emoji: "🦀", range: "21 Jun – 22 Jul", element: "Air",   dates: [[6,21],[7,22]] },
    { sign: "Leo",         symbol: "♌", emoji: "🦁", range: "23 Jul – 22 Agt", element: "Api",   dates: [[7,23],[8,22]] },
    { sign: "Virgo",       symbol: "♍", emoji: "🌾", range: "23 Agt – 22 Sep", element: "Bumi",  dates: [[8,23],[9,22]] },
    { sign: "Libra",       symbol: "♎", emoji: "⚖️", range: "23 Sep – 22 Okt", element: "Udara", dates: [[9,23],[10,22]] },
    { sign: "Scorpio",     symbol: "♏", emoji: "🦂", range: "23 Okt – 21 Nov", element: "Air",   dates: [[10,23],[11,21]] },
    { sign: "Sagittarius", symbol: "♐", emoji: "🏹", range: "22 Nov – 21 Des", element: "Api",   dates: [[11,22],[12,21]] },
  ];

  for (const z of zodiakData) {
    const [[sm, sd], [em, ed]] = z.dates;
    if ((month === sm && day >= sd) || (month === em && day <= ed)) return z;
  }
  return zodiakData[0];
}

export default function App() {
  const [zodiacResult, setZodiacResult] = useState(null);
  const [showZodiac, setShowZodiac] = useState(false);
  const [activeFilm, setActiveFilm] = useState(null);

  const umur = new Date().getFullYear() - tanggalLahir.getFullYear();
  const formattedDate = tanggalLahir.toLocaleDateString("id-ID", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  const handleCekZodiac = () => {
    const zodiac = getZodiac(tanggalLahir);
    setZodiacResult(zodiac);
    setShowZodiac(true);
  };

  return (
    <div className="app">
      <div className="noise" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <header className="hero">
        <div className="hero-badge">✦ Portfolio</div>
        <div className="avatar-ring">
          <div className="avatar">
            {nama.split(" ").map(n => n[0]).join("").slice(0,2)}
          </div>
        </div>
        <h1 className="hero-name">
          {nama.split(" ").map((word, i) => (
            <span key={i} className="name-word" style={{animationDelay:`${i*0.12}s`}}>
              {word}
            </span>
          ))}
        </h1>
        <div className="hero-job">
          <span className="job-dot" />
          {pekerjaan}
          <span className="job-dot" />
        </div>
        <div className="hero-meta">
          <div className="meta-card">
            <span className="meta-icon">📅</span>
            <div>
              <div className="meta-label">Tanggal Lahir</div>
              <div className="meta-value">{formattedDate}</div>
            </div>
          </div>
          <div className="meta-card">
            <span className="meta-icon">🎂</span>
            <div>
              <div className="meta-label">Usia</div>
              <div className="meta-value">{umur} Tahun</div>
            </div>
          </div>
          <div className="meta-card">
            <span className="meta-icon">📍</span>
            <div>
              <div className="meta-label">Lokasi</div>
              <div className="meta-value">Purwakarta, Jawa Barat, Indonesia</div>
            </div>
          </div>
        </div>
      </header>

      <section className="section zodiac-section">
        <div className="section-label">✦ Astrologi</div>
        <h2 className="section-title">Cek Zodiak Saya</h2>
        <p className="section-sub">Klik tombol untuk mengetahui zodiak berdasarkan tanggal lahir</p>
        <button className="zodiac-btn" onClick={handleCekZodiac}>
          <span className="btn-stars">✦</span>
          Reveal My Zodiac
          <span className="btn-stars">✦</span>
        </button>
        {showZodiac && zodiacResult && (
          <div className="zodiac-card" key={zodiacResult.sign}>
            <div className="zodiac-glow" />
            <div className="zodiac-symbol">{zodiacResult.symbol}</div>
            <div className="zodiac-emoji">{zodiacResult.emoji}</div>
            <h3 className="zodiac-name">{zodiacResult.sign}</h3>
            <div className="zodiac-tags">
              <span className="tag">Elemen {zodiacResult.element}</span>
              <span className="tag">{zodiacResult.range}</span>
            </div>
          </div>
        )}
      </section>

      <section className="section films-section">
        <div className="section-label">✦ Sinema</div>
        <h2 className="section-title">Film Favorit</h2>
        <p className="section-sub">5 film yang selalu bikin terkesima setiap nontonnya</p>
        <div className="films-grid">
          {filmFavorit.map((film, i) => (
            <div
              key={film.id}
              className={`film-card ${activeFilm === film.id ? "film-active" : ""}`}
              style={{animationDelay:`${i*0.09}s`, "--accent": film.warna}}
              onClick={() => setActiveFilm(activeFilm === film.id ? null : film.id)}
            >
              <div className="film-number">0{film.id}</div>
              <div className="film-poster-wrap">
                <img
                  src={film.poster}
                  alt={film.judul}
                  className="film-poster"
                  onError={(e) => { e.target.style.display="none"; }}
                />
                <div className="film-overlay"><span className="film-play">▶</span></div>
              </div>
              <div className="film-info">
                <h3 className="film-title">{film.judul}</h3>
                <div className="film-meta-row">
                  <span className="film-year">{film.tahun}</span>
                  <span className="film-genre">{film.genre}</span>
                </div>
                <div className="film-rating">
                  <span className="star">★</span>
                  <span className="rating-num">{film.rating}</span>
                  <span className="rating-max">/10</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-line" />
        <p>Dibuat dengan <span className="heart">♥</span> menggunakan React + Vite</p>
        <p className="footer-year">© {new Date().getFullYear()} {nama}</p>
      </footer>
    </div>
  );
}
