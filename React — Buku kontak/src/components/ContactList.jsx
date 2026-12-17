import { useTheme } from "../context/ThemeContext.jsx";

function ContactList({ contacts, loading, error, onRetry, onEdit, onDelete }) {
  const { theme } = useTheme();

  return (
    <section
      className={`panel-card contact-list-section contact-list-section--${theme}`}
      aria-label="Daftar kontak"
    >
      <div className="list-header">
        <h2>Daftar Kontak</h2>
        <span className="theme-indicator">
          Tema: {theme === "light" ? "Terang" : "Gelap"}
        </span>
      </div>

      {loading ? (
        <p className="status-box" role="status">
          Memuat data kontak...
        </p>
      ) : error ? (
        <div className="error-box" role="alert">
          <p>{error}</p>
          <button type="button" className="btn-primary" onClick={onRetry}>
            Coba lagi
          </button>
        </div>
      ) : contacts.length === 0 ? (
        <p className="status-box">
          Daftar kontak masih kosong. Tambahkan kontak baru melalui formulir di atas.
        </p>
      ) : (
        <ul className="contact-list">
          {contacts.map((kontak) => (
            <li key={kontak.id} className="contact-item">
              <div className="contact-info">
                <div className="contact-top">
                  <span className="contact-name">{kontak.nama}</span>
                  <span className="contact-category">{kontak.kategori}</span>
                </div>
                <p className="contact-email">{kontak.email}</p>
                <span className="contact-id">ID: {kontak.id}</span>
              </div>
              <div className="contact-actions">
                <button
                  type="button"
                  className="btn-edit"
                  onClick={() => onEdit(kontak)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => onDelete(kontak.id)}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ContactList;
