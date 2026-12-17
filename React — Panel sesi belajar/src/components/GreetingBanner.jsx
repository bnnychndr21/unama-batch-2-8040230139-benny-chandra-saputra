import { Component } from "react";

class GreetingBanner extends Component {
  render() {
    const { namaPeserta = "Mahasiswa" } = this.props;
    return (
      <header className="greeting-banner">
        <span className="greeting-badge">React Dasar &amp; Lifecycle</span>
        <h1>Selamat Datang di Panel Sesi Belajar, {namaPeserta}!</h1>
        <p>
          Pantau mentor yang bertugas dan kelola durasi sesi belajar Anda secara
          terstruktur.
        </p>
      </header>
    );
  }
}

export default GreetingBanner;
