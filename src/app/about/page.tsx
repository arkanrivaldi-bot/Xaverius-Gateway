
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { History, Eye, Target, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  const facilityImg = PlaceHolderImages.find(img => img.id === "lab-facility");
  const facultyImg = PlaceHolderImages.find(img => img.id === "faculty-meeting");

  return (
    <div className="pb-20 space-y-24">
      {/* Page Header */}
      <section className="bg-primary text-white py-24">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-5xl font-bold">Tentang SMA Xaverius 1</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Warisan keunggulan akademik dan pembentukan karakter sejak 1951 di jantung kota Palembang.
          </p>
        </div>
      </section>

      {/* History Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={facilityImg?.imageUrl || ""}
              alt="Fasilitas Sekolah"
              fill
              className="object-cover"
              data-ai-hint="old school building history"
            />
          </div>
          <div className="space-y-8">
            <div className="flex items-center gap-2 text-primary">
              <History className="h-6 w-6" />
              <span className="font-bold uppercase tracking-wider text-sm">Sejarah Singkat</span>
            </div>
            <h2 className="text-4xl font-bold leading-tight">Berdedikasi untuk Pendidikan Sejak Puluhan Tahun</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              SMA Xaverius 1 Palembang didirikan dengan semangat untuk memberikan layanan pendidikan berkualitas tinggi bagi masyarakat Palembang dan sekitarnya. Sebagai bagian dari Yayasan Xaverius Palembang, kami terus berinovasi mengikuti perkembangan zaman namun tetap teguh pada nilai-nilai integritas dan kemanusiaan.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Dalam perjalanannya, ribuan alumni telah berhasil menempuh pendidikan tinggi bergengsi di dalam maupun luar negeri dan berkontribusi secara signifikan bagi bangsa dan negara.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-secondary/30 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="border-none shadow-lg p-10 bg-white">
              <div className="mb-6 inline-flex p-4 bg-primary/10 rounded-2xl">
                <Eye className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold mb-6">Visi Kami</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                "Terwujudnya komunitas pembelajar yang cerdas, berintegritas, dan berjiwa melayani di tingkat nasional dan internasional."
              </p>
            </Card>
            <Card className="border-none shadow-lg p-10 bg-white">
              <div className="mb-6 inline-flex p-4 bg-accent/10 rounded-2xl">
                <Target className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-3xl font-bold mb-6">Misi Kami</h3>
              <ul className="space-y-4">
                {[
                  "Menyelenggarakan pendidikan yang bermutu tinggi dan inklusif.",
                  "Mengembangkan potensi intelektual, emosional, dan spiritual secara seimbang.",
                  "Menumbuhkan semangat pengabdian dan kepedulian sosial.",
                  "Menjalin kerjasama global dalam rangka peningkatan kualitas lulusan.",
                ].map((misi, i) => (
                  <li key={i} className="flex gap-3 text-muted-foreground">
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-accent" />
                    <span className="text-lg">{misi}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-primary">Tenaga Pendidik & Kependidikan</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Dipandu oleh pengajar berpengalaman dan berdedikasi yang siap membimbing siswa mencapai potensi terbaik mereka.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Kualitas Pengajaran Tanpa Kompromi</h3>
            <p className="text-muted-foreground leading-relaxed">
              Tim pengajar kami terdiri dari lulusan-lulusan universitas terkemuka dengan kualifikasi magister dan sertifikasi profesional. Kami percaya bahwa guru bukan sekadar pemberi materi, melainkan mentor yang menginspirasi.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-1">
                <div className="text-3xl font-bold text-primary">85+</div>
                <div className="text-sm text-muted-foreground font-medium">Guru Bersertifikasi</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-primary">15+</div>
                <div className="text-sm text-muted-foreground font-medium">Karyawan Kependidikan</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-primary">12</div>
                <div className="text-sm text-muted-foreground font-medium">Rasio Siswa-Guru</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground font-medium">Dukungan Konseling</div>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src={facultyImg?.imageUrl || ""}
              alt="Faculty Meeting"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
