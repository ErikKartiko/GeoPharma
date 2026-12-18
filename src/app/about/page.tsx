import type { Metadata } from "next";
import { Compass, Gamepad2, GraduationCap, Layers, MapPinned, MessageCircle, Scale } from "lucide-react";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = { title: "Tentang — GeoPharma Quest" };

const sequence = [
  { icon: Compass, title: "Eksplorasi Geografis", text: "Pemain menjelajahi peta dan memilih lokasi simulasi." },
  { icon: Layers, title: "Skenario Kontekstual", text: "Situasi farmasi realistis yang sesuai dengan konteks lokasi." },
  { icon: Gamepad2, title: "Pengambilan Keputusan", text: "Tiga pertanyaan pilihan ganda pada tiap misi." },
  { icon: MessageCircle, title: "Umpan Balik", text: "Penjelasan langsung untuk setiap jawaban benar maupun salah." },
  { icon: GraduationCap, title: "Refleksi Pembelajaran", text: "Pemain menuliskan hal penting yang dipelajari." },
];

export default function AboutPage() {
  return (
    <div className="gp-fade-up space-y-6">
      <PageHeading
        eyebrow="Tentang"
        title="Tentang GeoPharma Quest"
        subtitle="Game edukasi farmasi berbasis lokasi yang memadukan GIS, pembelajaran kontekstual, dan gamifikasi."
      />

      <section className="rounded-3xl bg-gradient-to-br from-navy-900 to-teal-700 p-6 text-white shadow-lg sm:p-8">
        <MapPinned className="h-8 w-8 text-teal-300" aria-hidden />
        <h2 className="mt-3 text-xl font-bold">Prototipe Penelitian Akademik</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-navy-100 sm:text-base">
          GeoPharma Quest adalah <em>serious game</em> untuk mahasiswa farmasi. Pemain menjelajahi
          lokasi simulasi di sekitar Jember, Jawa Timur, menghadapi skenario terkait obat,
          menyelesaikan misi, dan mendapatkan poin pengalaman (XP). Seluruh progres disimpan di
          peramban melalui LocalStorage — tidak ada akun, server, atau basis data eksternal.
        </p>
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-navy-100 sm:p-8">
        <h2 className="text-lg font-bold text-navy-900">Alur Desain Pembelajaran</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {sequence.map((s, i) => (
            <li key={s.title} className="rounded-2xl bg-navy-50/70 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-sky-500 text-white">
                <s.icon className="h-5 w-5" aria-hidden />
              </span>
              <p className="mt-3 text-xs font-bold text-teal-700">Langkah {i + 1}</p>
              <p className="font-semibold text-navy-900">{s.title}</p>
              <p className="mt-1 text-sm text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-navy-100">
          <h2 className="text-lg font-bold text-navy-900">Sistem XP & Level</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>• Jawaban benar: <strong>10 XP</strong></li>
            <li>• Menyelesaikan misi: <strong>+20 XP</strong></li>
            <li>• Maksimum per misi: <strong>50 XP</strong> (XP hanya diberikan sekali per misi)</li>
            <li>• Level 1: 0–49 · Level 2: 50–99 · Level 3: 100–149 · Level 4: 150–199 · Level 5: 200+</li>
          </ul>
        </section>
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-navy-100">
          <h2 className="text-lg font-bold text-navy-900">Teknologi</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            Next.js (App Router), TypeScript, React, Tailwind CSS, Leaflet & React Leaflet, peta
            dasar OpenStreetMap, ikon Lucide, dan LocalStorage. Data lokasi disimpan dalam berkas
            GeoJSON lokal.
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Peta © <a className="underline" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">kontributor OpenStreetMap</a>.
          </p>
        </section>
      </div>

      <section className="rounded-3xl border border-amber-200 bg-amber-50 p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold text-amber-900">
          <Scale className="h-5 w-5" aria-hidden />
          Batasan & Disclaimer
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-amber-900">
          <li>• Kelima lokasi adalah <strong>titik simulasi fiktif</strong> dengan koordinat demonstrasi; bukan apotek, rumah sakit, sekolah, atau fasilitas kesehatan nyata.</li>
          <li>• Aplikasi ini adalah simulasi edukasi dan <strong>tidak menggantikan</strong> konsultasi medis atau kefarmasian profesional.</li>
          <li>• Aplikasi tidak memberikan diagnosis maupun rekomendasi terapi personal.</li>
          <li>• Progres hanya tersimpan di peramban dan perangkat yang digunakan.</li>
        </ul>
      </section>
    </div>
  );
}
