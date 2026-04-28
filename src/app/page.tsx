
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { 
  Users, 
  Award, 
  BookOpen, 
  Calendar, 
  ArrowRight, 
  Trophy, 
  Microscope, 
  Globe,
  Star,
  CheckCircle2,
  GraduationCap
} from "lucide-react";

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === "hero-school");
  const newsImg = PlaceHolderImages.find(img => img.id === "students-learning");
  const sportsImg = PlaceHolderImages.find(img => img.id === "extracurricular-sports");

  const testimonials = [
    {
      name: "Andi Wijaya",
      role: "Alumni 2018",
      content: "Xaverius 1 membentuk disiplin dan karakter saya. Sekarang saya bisa bersaing di dunia kerja berkat pondasi yang kuat di sini.",
      avatar: "https://picsum.photos/seed/p1/100/100"
    },
    {
      name: "Siska Pratama",
      role: "Orang Tua Siswa",
      content: "Fasilitasnya sangat lengkap dan gurunya sangat peduli dengan perkembangan anak, tidak hanya nilai tapi juga budi pekerti.",
      avatar: "https://picsum.photos/seed/p2/100/100"
    },
    {
      name: "Budi Santoso",
      role: "Alumni 2020",
      content: "Pengalaman di eskul basket Xaverius tidak terlupakan. Kami diajarkan arti kerja sama tim yang sesungguhnya.",
      avatar: "https://picsum.photos/seed/p3/100/100"
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImg?.imageUrl || ""}
            alt={heroImg?.description || ""}
            fill
            className="object-cover brightness-[0.35]"
            priority
            data-ai-hint="school architecture"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white space-y-6">
          <Badge className="bg-accent hover:bg-accent text-white border-none py-1.5 px-4 text-sm mb-4 animate-fade-in shadow-lg">
            SMA Xaverius 1 Palembang
          </Badge>
          <h1 className="text-5xl md:text-7xl font-headline font-extrabold max-w-4xl leading-tight animate-fade-in [animation-delay:200ms]">
            Membentuk Masa Depan <span className="text-accent underline decoration-accent/30">Unggul & Berkarakter</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed animate-fade-in [animation-delay:400ms]">
            Pusat informasi pendidikan terintegrasi untuk mencetak generasi cerdas, berintegritas, dan berjiwa melayani. Bergabunglah bersama komunitas pembelajar terbaik di Palembang.
          </p>
          <div className="flex flex-wrap gap-4 pt-4 animate-fade-in [animation-delay:600ms]">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-7 shadow-xl">
              Penerimaan Siswa
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 text-lg px-8 py-7">
              Lihat Fasilitas
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="container mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Siswa Aktif", value: "1,200+", icon: Users },
            { label: "Guru Profesional", value: "85+", icon: Award },
            { label: "Kurikulum Unggul", value: "3+", icon: BookOpen },
            { label: "Alumni Sukses", value: "10k+", icon: Trophy },
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-2xl bg-white hover:translate-y-[-8px] transition-all duration-300">
              <CardContent className="p-8 flex flex-col items-center text-center space-y-2">
                <div className="p-4 bg-primary/10 rounded-2xl mb-2">
                  <stat.icon className="h-7 w-7 text-primary" />
                </div>
                <span className="text-3xl font-bold text-primary">{stat.value}</span>
                <span className="text-sm text-muted-foreground font-semibold uppercase tracking-wider">{stat.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Us Section */}
      <section className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="https://picsum.photos/seed/school-life/800/1000"
              alt="School Life"
              fill
              className="object-cover"
              data-ai-hint="students studying"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"></div>
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-primary leading-tight">Mengapa Memilih SMA Xaverius 1?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Kami tidak hanya memberikan materi pelajaran, tetapi kami membangun karakter dan integritas setiap siswa.
            </p>
            <div className="space-y-4">
              {[
                "Akreditasi A dengan nilai memuaskan",
                "Fasilitas laboratorium dan perpustakaan standar internasional",
                "Program beasiswa prestasi bagi siswa kurang mampu",
                "Rasio guru dan siswa yang ideal untuk bimbingan maksimal",
                "Jaringan alumni yang kuat dan tersebar di seluruh dunia"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <span className="text-lg font-medium text-foreground/80">{item}</span>
                </div>
              ))}
            </div>
            <Button className="bg-primary hover:bg-primary/90 px-8 py-6 rounded-full text-lg shadow-lg">
              Pelajari Lebih Lanjut
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="bg-secondary/20 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-primary">Program Unggulan Kami</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Kami menawarkan berbagai program akademik dan non-akademik yang dirancang untuk menggali potensi setiap siswa secara maksimal.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Sains & Teknologi",
                desc: "Laboratorium modern dan kurikulum sains berbasis riset untuk melatih cara berpikir kritis dan inovatif.",
                icon: Microscope,
              },
              {
                title: "Bahasa & Budaya",
                desc: "Penguasaan bahasa asing (Inggris, Mandarin, Jerman) sebagai bekal di era persaingan internasional.",
                icon: Globe,
              },
              {
                title: "Pengembangan Karakter",
                desc: "Program khusus pembentukan karakter Xaverian yang disiplin, jujur, dan memiliki jiwa melayani.",
                icon: Award,
              },
            ].map((item, i) => (
              <div key={i} className="group p-10 bg-white border border-border/50 rounded-3xl hover:border-primary transition-all shadow-sm hover:shadow-xl">
                <div className="w-16 h-16 bg-secondary flex items-center justify-center rounded-2xl mb-8 group-hover:bg-primary transition-colors duration-500 shadow-inner">
                  <item.icon className="h-8 w-8 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
                  {item.desc}
                </p>
                <Link href="/academics" className="inline-flex items-center text-primary font-bold group-hover:underline">
                  Pelajari detail <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-10">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-primary">Kata Alumni & Orang Tua</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Cerita inspiratif dari mereka yang telah merasakan pengalaman pendidikan di SMA Xaverius 1.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testi, i) => (
            <Card key={i} className="border-none shadow-lg bg-white relative overflow-visible">
              <CardContent className="p-10 pt-16">
                <div className="absolute -top-10 left-10 w-20 h-20 rounded-full border-4 border-white overflow-hidden shadow-xl">
                  <Image src={testi.avatar} alt={testi.name} fill className="object-cover" />
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-accent text-accent" />)}
                </div>
                <p className="italic text-muted-foreground mb-6 leading-relaxed">"{testi.content}"</p>
                <div>
                  <h4 className="font-bold text-lg">{testi.name}</h4>
                  <p className="text-primary text-sm font-semibold">{testi.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* News & Events Teaser */}
      <section className="bg-primary/5 py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-primary">Berita & Acara Terkini</h2>
              <p className="text-muted-foreground">Ikuti perkembangan terbaru dan agenda menarik di sekolah kami.</p>
            </div>
            <Button variant="outline" asChild className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-8">
              <Link href="/news">Lihat Semua Berita</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden border-none shadow-md hover:shadow-2xl transition-all duration-500 rounded-3xl group">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={newsImg?.imageUrl || ""}
                  alt="News 1"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <CardContent className="p-8 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">Prestasi</Badge>
                  <span className="text-xs text-muted-foreground">12 Oktober 2023</span>
                </div>
                <h3 className="text-xl font-bold leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                  Siswa SMA Xaverius 1 Menangkan Olimpiade Sains Nasional
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                  Kebanggaan bagi sekolah, tim olimpiade kami berhasil meraih medali emas dalam kompetisi bergengsi tahun ini...
                </p>
                <Link href="/news" className="inline-block text-primary text-sm font-bold hover:underline">
                  Baca Selengkapnya
                </Link>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-none shadow-md hover:shadow-2xl transition-all duration-500 rounded-3xl group">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={sportsImg?.imageUrl || ""}
                  alt="News 2"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <CardContent className="p-8 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="bg-accent/10 text-accent hover:bg-accent/20">Olahraga</Badge>
                  <span className="text-xs text-muted-foreground">05 November 2023</span>
                </div>
                <h3 className="text-xl font-bold leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                  Xaverius Cup 2023: Semangat Sportivitas Pelajar Palembang
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                  Turnamen basket tahunan Xaverius Cup kembali digelar dengan menghadirkan tim-tim terbaik se-kota Palembang...
                </p>
                <Link href="/news" className="inline-block text-primary text-sm font-bold hover:underline">
                  Baca Selengkapnya
                </Link>
              </CardContent>
            </Card>

            <div className="bg-white rounded-3xl p-10 border border-border/50 shadow-sm flex flex-col">
              <h4 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <Calendar className="text-primary h-6 w-6" />
                Kalender Kegiatan
              </h4>
              <div className="space-y-8 flex-grow">
                {[
                  { date: "15", month: "Nov", title: "Rapat Orang Tua Murid Semester Ganjil" },
                  { date: "22", month: "Nov", title: "Latihan Kepemimpinan Siswa (LKS)" },
                  { date: "02", month: "Des", title: "Ujian Akhir Semester Ganjil 2023" },
                ].map((event, i) => (
                  <div key={i} className="flex gap-5 items-start">
                    <div className="bg-primary text-white text-center px-4 py-2.5 rounded-2xl font-bold min-w-[65px] shadow-lg">
                      <div className="text-xl leading-none">{event.date}</div>
                      <div className="text-[10px] uppercase tracking-wider">{event.month}</div>
                    </div>
                    <div>
                      <h5 className="text-base font-bold leading-tight mb-1">{event.title}</h5>
                      <span className="text-xs text-muted-foreground flex items-center gap-1 uppercase tracking-tighter">
                        <Calendar size={10} /> 08:00 - Selesai
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="link" className="px-0 mt-8 text-primary h-auto flex items-center font-bold" asChild>
                <Link href="/news">Lihat Kalender Lengkap <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-10">
        <Card className="bg-primary text-white border-none overflow-hidden relative rounded-[2rem] shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/20 rounded-full translate-x-32 -translate-y-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full -translate-x-32 translate-y-32 blur-3xl"></div>
          <CardContent className="p-16 md:p-24 relative z-10 flex flex-col md:flex-row items-center gap-12 justify-between">
            <div className="space-y-8 max-w-2xl text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Siap Menjadi Bagian dari Xaverian?</h2>
              <p className="text-xl text-primary-foreground/90 leading-relaxed font-medium">
                Pendaftaran tahun ajaran baru 2024/2025 telah dibuka. Mulailah perjalanan akademikmu bersama komunitas yang mendukung pertumbuhanmu.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 shrink-0">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-10 py-8 text-xl font-bold rounded-2xl shadow-xl">
                Daftar Sekarang
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-10 py-8 text-xl font-bold rounded-2xl">
                Hubungi Kami
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
