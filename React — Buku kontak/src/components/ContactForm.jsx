import { useEffect, useState } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactForm({ editingContact, onSubmitContact, onCancelEdit }) {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [kategori, setKategori] = useState("Mahasiswa");
  const [errorValidasi, setErrorValidasi] = useState("");

  useEffect(() => {
    if (editingContact) {
      setNama(editingContact.nama);
      setEmail(editingContact.email);
      setKategori(editingContact.kategori);
      setErrorValidasi("");
    } else {
      setNama("");
      setEmail("");
      setKategori("Mahasiswa");
      setErrorValidasi("");
    }
  }, [editingContact]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const namaBersih = nama.trim();
    const emailBersih = email.trim();

    if (!namaBersih) {
      setErrorValidasi("Nama kontak tidak boleh kosong.");
      return;
    }

    if (!EMAIL_REGEX.test(emailBersih)) {
      setErrorValidasi("Format email tidak valid (contoh: andi@kampus.ac.id).");
      return;
    }

    setErrorValidasi("");
    onSubmitContact({
      id: editingContact ? editingContact.id : `kontak-${Date.now()}`,
      nama: namaBersih,
      email: emailBersih,
      kategori
    });

    if (!editingContact) {
      setNama("");
      setEmail("");
      setKategori("Mahasiswa");
    }
  };

  return (
    <section className="panel-card" aria-label="Formulir kontak">
      <h2>{editingContact ? `Edit Kontak (${editingContact.id})` : "Tambah Kontak Baru"}</h2>
      <form onSubmit={handleSubmit} className="contact-form" noValidate>
        <div className="form-field">
          <label htmlFor="nama-kontak">Nama Lengkap</label>
          <input
            id="nama-kontak"
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: Andi Saputra"
          />
        </div>

        <div className="form-field">
          <label htmlFor="email-kontak">Alamat Email</label>
          <input
            id="email-kontak"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Contoh: andi@kampus.ac.id"
          />
        </div>

        <div className="form-field">
          <label htmlFor="kategori-kontak">Kategori</label>
          <select
            id="kategori-kontak"
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
          >
            <option value="Mahasiswa">Mahasiswa</option>
            <option value="Mentor">Mentor</option>
            <option value="Dosen">Dosen</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>

        {errorValidasi && (
          <p className="validation-error" role="alert">
            {errorValidasi}
          </p>
        )}

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {editingContact ? "Simpan Perubahan" : "Tambah Kontak"}
          </button>
          {editingContact && (
            <button type="button" className="btn-secondary" onClick={onCancelEdit}>
              Batal
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ContactForm;
