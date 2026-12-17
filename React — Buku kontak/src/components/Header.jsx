import { useTheme } from "../context/ThemeContext.jsx";

function Header({ totalContacts }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={`app-header app-header--${theme}`}>
      <div>
        <span className="app-badge">React Pengelolaan Data &amp; State</span>
        <h1>Buku Kontak Interaktif</h1>
        <p>Total kontak tersimpan: <strong>{totalContacts}</strong></p>
      </div>
      <button
        type="button"
        id="theme-toggle"
        className="btn-theme"
        onClick={toggleTheme}
      >
        {theme === "light" ? "Ubah ke Mode Gelap" : "Ubah ke Mode Terang"}
      </button>
    </header>
  );
}

export default Header;
