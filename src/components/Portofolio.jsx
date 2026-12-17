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
    link: "https://canva.link/5w8giv2tnb6ize7"  ,
    logo: "/layanan/logo-canva.webp"
  },
  {
     id: "unsur-unsur_seni_rupa",
    judul: "Unsur - Unsur Seni Rupa",
    jenis: "Seni Budaya",
    jenjang: "SD",
    sebelum: "/portofolio/sbksebelum.png",
    sesudah: "/portofolio/sbksesudah.png",
    link: "https://canva.link/v8v4db0fq1rf3gg",
    logo: "/layanan/logo-canva.webp" 
  },
   {
     id: "bahasa-indonesia-sd",
    judul: "Bahasa Indonesia SD",
    jenis: "Bahasa Indonesia",
    jenjang: "SD",
    sesudah: "/portofolio/bahindowordwall.png",
    link: "https://wordwall.net/id/resource/126067739?wwmethod=link&wwref=e3zoaxuugjlmwuhqibpa"  ,
    logo: "/layanan/logo-wordwall.webp"
  },
  {
     id: "pai-sd",
    judul: "Pendidikan Agama Islam SD",
    jenis: "Pendidikan Agama Islam",
    jenjang: "SD",
    sesudah: "/portofolio/paiwordwall.png",
    link: "https://wordwall.net/id/resource/126216834?wwmethod=link&wwref=eeczu7rkx85xjt6k0471" ,
    logo: "/layanan/logo-wordwall.webp"
  },
  {
     id: "bahasa-inggris-sd",
    judul: "Bahasa Inggris SD",
    jenis: "Bahasa Inggris",
    jenjang: "SD",
    sesudah: "/portofolio/bingwordwall.png",
    link: "https://wordwall.net/id/resource/126217031?wwmethod=link&wwref=ko7v5y4zvw88l77j7kbz" ,
    logo: "/layanan/logo-wordwall.webp"
  },
    {
     id: "ipa",
    judul: "IPA SD",
    jenis: "IPA",
    jenjang: "SD",
    sesudah: "/portofolio/ipawordwall.png",
    link: "https://wordwall.net/id/resource/126073935?wwmethod=link&wwref=yxnn4jn3myqvmkl443s9" ,
    logo: "/layanan/logo-wordwall.webp"
  },



];


const Kartu = ({ item }) => {
  const [lihat, setLihat] = useState("sesudah");

  // Before-after aktif hanya jika kedua gambar tersedia
  const adaPerbandingan = Boolean(item.sebelum && item.sesudah);

  const gambarUtama = item.sesudah || item.sebelum;

  const lapisan = adaPerbandingan
    ? [
        { k: "sesudah", src: item.sesudah },
        { k: "sebelum", src: item.sebelum },
      ]
    : gambarUtama
      ? [{ k: "sesudah", src: gambarUtama }]
      : [];

  return (
    <article className="overflow-hidden rounded-3xl border border-blue-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60">

      <div className="relative aspect-video overflow-hidden bg-blue-50">

        {/* GAMBAR */}
        {lapisan.length > 0 ? (
          lapisan.map(({ k, src }) => {
            const aktif = !adaPerbandingan || lihat === k;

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
          })
        ) : (
          <div className="flex h-full items-center justify-center text-sm font-semibold text-slate-400">
            Gambar belum tersedia
          </div>
        )}

        {/* LOGO WEBP OPSIONAL */}
        {item.logo && (
          <div className="absolute left-3 top-3 z-20 flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/70 bg-white/95 p-1.5 shadow-md">
            <img
              src={item.logo}
              alt={`Logo ${item.jenis}`}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
        )}

        {/* BEFORE AFTER OPSIONAL */}
        {adaPerbandingan && (
          <div className="absolute bottom-3 left-3 z-20 flex rounded-full bg-white/90 p-1 text-xs font-extrabold shadow-lg backdrop-blur-sm">
            {["sebelum", "sesudah"].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setLihat(k)}
                aria-pressed={lihat === k}
                className={`rounded-full px-3 py-1.5 capitalize transition-colors duration-300 ${
                  lihat === k
                    ? "bg-[#024C99] text-white"
                    : "text-slate-600 hover:bg-blue-50"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        )}

      </div>

      {/* INFORMASI KARTU */}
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

        <h3 className="mt-3 text-lg font-black text-slate-800">
          {item.judul}
        </h3>

        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex font-extrabold text-[#024C99] hover:text-[#009DFC]"
          >
            Lihat demo ↗
          </a>
        )}
      </div>

    </article>
  );
};



export default function Portofolio() {
  const [lihatSemua, setLihatSemua] = useState(false);

  const karyaTampil = lihatSemua
    ? karya
    : karya.slice(0, 3);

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

            {/* TOMBOL LIHAT SEMUA */}
            {karya.length > 3 && (
              <div className="mb-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setLihatSemua(!lihatSemua)}
                  aria-expanded={lihatSemua}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#024C99] px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#009DFC]"
                >
                  {lihatSemua
                    ? "Tampilkan Lebih Sedikit"
                    : "Lihat Semua"
                  }

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    {lihatSemua ? "↑" : "↗"}
                  </span>
                </button>
              </div>
            )}

            {/* GRID PORTOFOLIO */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {karyaTampil.map((item) => (
                <Kartu
                  key={item.id}
                  item={item}
                />
              ))}
            </div>

          </>
        ) : (
          <div className="mx-auto max-w-2xl rounded-3xl border-2 border-dashed border-blue-200 bg-white p-8 text-center sm:p-12">

            <span className="text-5xl" aria-hidden="true">
              🖼️
            </span>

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


