import { useState } from "react";
import { waLink } from "../config";
import { trackClick } from "../lib/track";

/*
  Isi daftar ini kalau hasil nyata sudah ada. Kosong = tampil "segera hadir".
  Simpan gambar di folder public/portofolio/.

  {
    id: "ipa-gaya",                         // unik
    judul: "Media IPA: Gaya dan Gerak",
    jenis: "Canva",                         // "Canva" atau "Wordwall"
    jenjang: "SMP",                         // opsional
    sesudah: "/portofolio/ipa-sesudah.jpg", // wajib
    sebelum: "/portofolio/ipa-sebelum.jpg", // opsional, memunculkan tombol Sebelum/Sesudah
    link: "https://www.canva.com/...",      // opsional, tombol "Lihat demo"
  }
*/
const karya = [
  {
    id: "ppkn-perilaku pancasila",
    judul: "Aku Berperilaku Pancasila",
    jenis: "PPKn",
    jenjang: "SD",
    sebelum: "/portofolio/ppkn-pp-sebelum.png",
    sesudah: "/portofolio/ppkn-pp-sesudah.jpg",
    link: "https://canva.link/z181uaqywb2f1rm"
  
  },
  {
     id: "Aplikasi_pengolah_kata",
    judul: "Aplikasi Pengolah Kata",
    jenis: "Informatika",
    jenjang: "SMP",
    sebelum: "/portofolio/inforsebelum.png",
    sesudah: "/portofolio/inforsesudah.png",
    link: "https://canva.link/i52lqryq0tcn6rx" 
  },
  {
     id: "menemukan_solusi_pada_masalah_gerak",
    judul: "Menemukan solusi pada masalah gerak",
    jenis: "PJOK",
    jenjang: "SMP",
    sebelum: "/portofolio/pjoksebelum.png",
    sesudah: "/portofolio/pjoksesudah.png",
    link: "https://canva.link/b9lnxv9dq2fqh24" 
  },
  {
     id: "mari_mengenal_kegiatan_ekonomi",
    judul: "Mari Mengenal Kegiatan Ekonomi",
    jenis: "IPS",
    jenjang: "SMP",
    sebelum: "/portofolio/ipssebelum.png",
    sesudah: "/portofolio/ipssesudah.png",
    link: "https://canva.link/8mf1lx4k7gpsacm" 
  },
  {
     id: "mengenal_simbol_matematika",
    judul: "Mengenal Simbol Matematika",
    jenis: "Matematika",
    jenjang: "SD",
    sebelum: "/portofolio/mtksebelum.png",
    sesudah: "/portofolio/mtksesudah.png",
    link: "https://canva.link/hgs6zs2d0ioup00" 
  },
  {
     id: "sistem_indra_manusia",
    judul: "Sistem Indra Manusia",
    jenis: "IPA",
    jenjang: "SMP",
    sebelum: "/portofolio/ipasebelum.png",
    sesudah: "/portofolio/ipasesudah.png",
    link: "https://canva.link/5w8giv2tnb6ize7" 
  },
  {
     id: "unsur-unsur_seni_rupa",
    judul: "Unsur - Unsur Seni Rupa",
    jenis: "Seni Budaya",
    jenjang: "SD",
    sebelum: "/portofolio/sbksebelum.png",
    sesudah: "/portofolio/sbksesudah.png",
    link: "https://canva.link/v8v4db0fq1rf3gg" 
  },
  {
     id: "unsur-unsur_seni_rupa",
    judul: "Unsur - Unsur Seni Rupa",
    jenis: "Seni Budaya",
    jenjang: "SD",
    sebelum: "/portofolio/sbksebelum.png",
    sesudah: "/portofolio/sbksesudah.png",
    link: "https://canva.link/v8v4db0fq1rf3gg" 
  }


];

const Kartu = ({ item }) => {
  const [lihat, setLihat] = useState("sesudah");
  const adaSebelum = Boolean(item.sebelum);
  const tampil = lihat === "sebelum" && adaSebelum ? "sebelum" : "sesudah";

  // Dua gambar ditumpuk. Yang aktif opacity 100, yang lain 0, lalu cross-fade.
  const lapisan = [
    { k: "sesudah", src: item.sesudah },
    ...(adaSebelum ? [{ k: "sebelum", src: item.sebelum }] : []),
  ];

  return (
    <article className="overflow-hidden rounded-3xl border border-blue-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60">
      <div className="relative aspect-video overflow-hidden bg-blue-50">
        {lapisan.map(({ k, src }) => {
          const aktif = tampil === k;
          return (
            <img
              key={k}
              src={src}
              alt={`${item.judul} (${k})`}
              aria-hidden={!aktif}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-in-out motion-reduce:transition-none ${
                aktif
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-105 opacity-0"
              }`}
            />
          );
        })}
        {adaSebelum && (
          <div className="absolute bottom-3 left-3 z-10 flex rounded-full bg-white/90 p-1 text-xs font-extrabold shadow">
            {["sebelum", "sesudah"].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setLihat(k)}
                aria-pressed={lihat === k}
                className={`rounded-full px-3 py-1 capitalize transition-colors duration-300 motion-reduce:transition-none ${
                  lihat === k ? "bg-[#024C99] text-white" : "text-slate-600"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-[#024C99]">
            {item.jenis}
          </span>
          {item.jenjang && (
            <span className="rounded-full bg-orange-50 px-3 py-1 text-[#D97720]">
              {item.jenjang}
            </span>
          )}
        </div>
        <h3 className="mt-3 text-lg font-black text-slate-800">{item.judul}</h3>
        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex font-extrabold text-[#024C99]"
          >
            Lihat demo ↗
          </a>
        )}
      </div>
      
    </article>

  
  );
  
};


export default function Portofolio() {
  const [posisi, setPosisi] = useState(0);

  const jumlahTampil = 3;
  const maksimalPosisi = Math.max(0, karya.length - jumlahTampil);

  const geserKanan = () => {
    setPosisi((prev) => Math.min(prev + 1, maksimalPosisi));
  };

  const geserKiri = () => {
    setPosisi((prev) => Math.max(prev - 1, 0));
  };

  return (
    <section
      id="portofolio"
      className="bg-[#F7FBFF] px-5 py-20 sm:px-8 md:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-widest text-[#F7963A]">
            Portofolio
          </p>

          <h2 className="text-3xl font-black leading-tight text-[#024C99] sm:text-4xl">
            Contoh Hasil Media Pembelajaran
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Lihat tampilan media Canva dan evaluasi Wordwall yang kami buat.
          </p>
        </div>

        {karya.length > 0 ? (
          <>
            {/* NAVIGASI KANAN */}
            <div className="mb-6 flex items-center justify-end gap-3">

              <span className="mr-auto text-sm font-semibold text-slate-500">
                {posisi + 1}–{Math.min(posisi + jumlahTampil, karya.length)} dari {karya.length} karya
              </span>

             
            </div>

         {/* SLIDER CARD */}
<div className="overflow-hidden">
  <div
    className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none"
    style={{
      transform: `translateX(-${posisi * (100 / jumlahTampil)}%)`,
    }}
  >
    {karya.map((item) => (
      <div
        key={item.id}
        className="w-full shrink-0 px-2 sm:w-1/2 lg:w-1/3"
      >
        <Kartu item={item} />
      </div>
    ))}
  </div>
</div>

{/* NAVIGASI TENGAH BAWAH */}
<div className="mt-8 flex items-center justify-center gap-4">

  <button
    type="button"
    onClick={geserKiri}
    disabled={posisi === 0}
    aria-label="Geser ke kiri"
    className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-100 bg-white text-xl font-bold text-[#024C99] shadow-sm transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-30"
  >
    ←
  </button>

  <span className="text-sm font-bold text-slate-500">
    {posisi + 1} / {maksimalPosisi + 1}
  </span>

  <button
    type="button"
    onClick={geserKanan}
    disabled={posisi >= maksimalPosisi}
    aria-label="Geser ke kanan"
    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#024C99] text-xl font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-[#009DFC] disabled:cursor-not-allowed disabled:opacity-30"
  >
    →
  </button>

</div>
          </>
        ) : (
          <div className="mx-auto max-w-2xl rounded-3xl border-2 border-dashed border-blue-200 bg-white p-8 text-center sm:p-12">
            <span className="text-5xl" aria-hidden="true">🖼️</span>

            <h3 className="mt-4 text-xl font-black text-[#024C99]">
              Portofolio segera hadir
            </h3>

            <p className="mt-3 leading-7 text-slate-600">
              Contoh hasil nyata sedang disiapkan. Ingin melihat contoh yang
              sesuai kebutuhan Anda? Tanyakan langsung lewat WhatsApp.
            </p>

            <a
              href={waLink("Halo SmartDeck, saya ingin melihat contoh hasil media pembelajaran.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick("portofolio")}
              className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[#024C99] to-[#009DFC] px-6 py-3 font-extrabold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1"
            >
              Minta contoh hasil ↗
            </a>
          </div>
        )}

      </div>
    </section>
  );
}

