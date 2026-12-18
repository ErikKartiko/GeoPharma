import { ShieldAlert } from "lucide-react";

export function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 ${className}`}
    >
      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
      <p className="leading-relaxed">
        <strong>Disclaimer:</strong> GeoPharma Quest adalah simulasi edukasi. Seluruh lokasi pada
        peta bersifat fiktif dan konten tidak menggantikan konsultasi medis maupun kefarmasian
        profesional. Untuk keluhan kesehatan atau pertanyaan tentang obat, hubungi apoteker atau
        tenaga kesehatan.
      </p>
    </div>
  );
}
