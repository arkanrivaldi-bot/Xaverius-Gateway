
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { 
  BookOpen, 
  Music, 
  Code, 
  Dumbbell, 
  Palette, 
  Globe, 
  FlaskConical, 
  Lightbulb, 
  Shield, 
  Trophy, 
  Map,
  Heart,
  Flag,
  Microscope,
  Cpu
} from "lucide-react";

const programs = [
  {
    title: "IPA (Sains)",
    icon: FlaskConical,
    color: "bg-pink-500",
    desc: "Fokus pada penguasaan konsep alam, fisika, kimia, dan biologi melalui metode eksperimental di laboratorium modern.",
  },
  {
    title: "IPS (Sosial)",
    icon: Globe,
    color: "bg-rose-500",
    desc: "Mempelajari struktur sosial, ekonomi modern, geografi, dan sejarah untuk memahami dinamika masyarakat global.",
  },
  {
    title: "Bahasa",
    icon: Lightbulb,
    color: "bg-fuchsia-500",
    desc: "Pengembangan kompetensi linguistik dan sastra (Inggris, Mandarin, Jerman) untuk komunikasi internasional.",
  },
];

const extracurriculars = [
  { name: "Basket", icon: Trophy, category: "Olahraga" },
  { name: "Sepak Bola", icon: Trophy, category: "Olahraga" },
  { name: "Pencak Silat", icon: Shield, category: "Olahraga" },
  { name: "Badminton", icon: Trophy, category: "Olahraga" },
  { name: "Tenis Meja", icon: Trophy, category: "Olahraga" },
  { name: "Paduan Suara", icon: Music, category: "Seni" },
  { name: "Coding Club", icon: Cpu, category: "Sains & Teknologi" },
  { name: "Seni Lukis", icon: Palette, category: "Seni" },
  { name: "English Club", icon: Globe, category: "Akademik" },
  { name: "Jurnalistik", icon: BookOpen, category: "Akademik" },
  { name: "Pramuka", icon: Map, category: "Organisasi" },
  { name: "Paskibra", icon: Flag, category: "Organisasi" },
  { name: "PMR (Palang Merah)", icon: Heart, category: "Organisasi" },
  { name: "KIR (Karya Ilmiah)", icon: Microscope, category: "Sains & Teknologi" },
  { name: "Modern Dance", icon: Music, category: "Seni" },
];

export default function AcademicsPage() {
  const libraryImg = PlaceHolderImages.find(img => img.id === "library");
  const artImg = PlaceHolderImages.find(img => img.id === "art-class");

  return (
    <div className="pb-20 space-y-24">
      {/* Header */}
      <section className="bg-primary text-white py-24">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-5xl font-bold">Akademik & Program</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Kurikulum komprehensif yang dirancang untuk membekali siswa dengan kompetensi masa depan.
          </p>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold text-primary">Kurikulum Merdeka</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kami menerapkan Kurikulum Merdeka yang memberikan fleksibilitas bagi siswa untuk mendalami minat sesuai bakat mereka melalui proyek P5.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((prog, i) => (prog && (
            <Card key={i} className="border-none shadow-lg hover:shadow-2xl transition-all group rounded-3xl overflow-hidden">
              <CardContent className="p-10 space-y-6">
                <div className={`w-16 h-16 ${prog.color} text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  <prog.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold">{prog.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {prog.desc}
                </p>
              </CardContent>
            </Card>
          )))}
        </div>
      </section>

      {/* Facilities Highlight */}
      <section className="bg-secondary/30 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-primary">Lingkungan Belajar yang Kondusif</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Pembelajaran di SMA Xaverius 1 didukung oleh fasilitas modern yang lengkap, mulai dari perpustakaan digital hingga laboratorium komputer tercanggih di Palembang.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Perpustakaan 10k+ Koleksi",
                  "Laboratorium Biologi & Kimia",
                  "Studio Musik & Seni",
                  "Outdoor Sport Center (Basket & Bola)",
                  "Wi-Fi Kecepatan Tinggi Seluruh Area",
                  "Kantin Sehat & Higienis",
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 items-center text-foreground font-semibold">
                    <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[500px] rounded-[2rem] overflow-hidden shadow-2xl">
              <Image
                src={libraryImg?.imageUrl || ""}
                alt="Library"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Extracurriculars */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold text-primary">Ekstrakurikuler (Eskul)</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Wadah bagi siswa untuk berekspresi, berprestasi, dan membangun karakter di luar jam kelas.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {extracurriculars.map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-border/50 text-center space-y-4 hover:border-accent hover:shadow-xl transition-all cursor-default group">
              <div className="mx-auto w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                <item.icon className="h-7 w-7" />
              </div>
              <div>
                <h4 className="font-bold text-base group-hover:text-accent transition-colors">{item.name}</h4>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 relative h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl group">
           <Image
            src={artImg?.imageUrl || ""}
            alt="Art class"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-[2s]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex items-end p-16">
            <div className="text-white max-w-3xl">
              <h3 className="text-4xl font-bold mb-4">Tumbuhkan Kreativitas & Prestasi</h3>
              <p className="text-xl opacity-90 font-medium leading-relaxed">Kami mendukung setiap bakat, hobi, dan minat siswa menjadi sebuah prestasi yang membanggakan di tingkat nasional maupun internasional.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
