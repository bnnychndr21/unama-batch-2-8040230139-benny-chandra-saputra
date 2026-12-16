const formChecklist = document.querySelector("#form-checklist");
const inputItem = document.querySelector("#input-item");
const pesanError = document.querySelector("#pesan-error");
const penghitungAktif = document.querySelector("#penghitung-aktif");
const pesanKosong = document.querySelector("#pesan-kosong");
const daftarItem = document.querySelector("#daftar-item");

function perbaruiStatusDaftar() {
  const semuaItem = daftarItem.querySelectorAll(".item-checklist");
  const itemSelesai = daftarItem.querySelectorAll(".item-checklist.selesai");
  const jumlahAktif = semuaItem.length - itemSelesai.length;

  penghitungAktif.textContent = `${jumlahAktif} aktif`;
  pesanKosong.hidden = semuaItem.length > 0;
}

function buatElemenItem(judul) {
  const li = document.createElement("li");
  li.className = "item-checklist";

  const spanJudul = document.createElement("span");
  spanJudul.className = "judul-item";
  spanJudul.textContent = judul;

  const grupTombol = document.createElement("div");
  grupTombol.className = "grup-tombol";

  const tombolStatus = document.createElement("button");
  tombolStatus.type = "button";
  tombolStatus.className = "btn-status";
  tombolStatus.setAttribute("aria-pressed", "false");
  tombolStatus.textContent = "Tandai Selesai";

  tombolStatus.addEventListener("click", () => {
    const sudahSelesai = li.classList.toggle("selesai");
    tombolStatus.setAttribute("aria-pressed", String(sudahSelesai));
    tombolStatus.textContent = sudahSelesai ? "Selesai" : "Tandai Selesai";
    perbaruiStatusDaftar();
  });

  const tombolHapus = document.createElement("button");
  tombolHapus.type = "button";
  tombolHapus.className = "btn-hapus";
  tombolHapus.textContent = "Hapus";

  tombolHapus.addEventListener("click", () => {
    li.remove();
    perbaruiStatusDaftar();
  });

  grupTombol.append(tombolStatus, tombolHapus);
  li.append(spanJudul, grupTombol);
  return li;
}

formChecklist.addEventListener("submit", (event) => {
  event.preventDefault();

  const judulBersih = inputItem.value.trim();
  if (judulBersih === "") {
    pesanError.textContent = "Judul item tidak boleh kosong.";
    pesanError.hidden = false;
    inputItem.focus();
    return;
  }

  pesanError.hidden = true;
  pesanError.textContent = "";

  const elemenBaru = buatElemenItem(judulBersih);
  daftarItem.append(elemenBaru);
  inputItem.value = "";
  inputItem.focus();

  perbaruiStatusDaftar();
});

// Inisialisasi status awal saat halaman dimuat
perbaruiStatusDaftar();
