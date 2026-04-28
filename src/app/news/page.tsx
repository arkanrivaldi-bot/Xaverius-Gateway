
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Calendar, MapPin, ArrowRight } from "lucide-react";

export default function NewsPage() {
  const newsItems = [
    {
      title: "Pelepasan Siswa Berprestasi ke Tingkat Internasional",
      date: "20 Okt 2023",
      category: "Prestasi",
      img: "https://picsum.photos/seed/news-1/600/400",
    },
    {
      title: "Workshop Literasi Digital untuk Masa Depan Cerah",
      date: "18 Okt 2023",
      category: "Akademik",
      img: "https://picsum.photos/seed/news-2/600/400",
    },
    {
      title: "Peringatan Bulan Bahasa: Gali Potensi Lewat Kata",
      date: "15 Okt 2023",
      category: "Acara",
      img: "https://picsum.photos/seed/news-3/600/400",
    },
    {
      title: "Fasilitas Laboratorium Komputer Baru Resmi Digunakan",
      date: "10 Okt 2023",
      category: "Fasilitas",
      img: "https://picsum.photos/seed/news-4/600/400",
    },
    {
      title: "Kunjungan Studi Banding dari SMA Pangudi Luhur",
      date: "05 Okt 2023",
      category: "Kerjasama",
      img: "https://picsum.photos/seed/news-5/600/400",
    },
    {
      title: "Pemeriksaan Kesehatan Berkala bagi Seluruh Siswa",
      date: "01 Okt 2023",
      category: "Kesehatan",
      img: "https://picsum.photos/seed/news-6/600/400",
    },
  ];

  return (
    <div className="pb-20 space-y-20">
      {/* Header */}
      <section className="bg-primary text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-5xl font-bold">Berita & Acara</h1>
            <p className="text-xl text-primary-foreground/80">
              Tetap terhubung dengan semua aktivitas dan pencapaian luar biasa di SMA Xaverius 1 Palembang.
            </p>
            <div className="relative max-w-lg mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-primary h-5 w-5" />
              <Input 
                placeholder="Cari berita atau kegiatan..." 
                className="pl-10 h-12 bg-white text-foreground rounded-full border-none focus-visible:ring-2 focus-visible:ring-accent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* News Grid */}
          <div className="lg:col-span-2 space-y-12">
            <h2 className="text-3xl font-bold border-b pb-4">Berita Terbaru</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {newsItems.map((item, i) => (
                <Card key={i} className="group border-none shadow-md hover:shadow-xl transition-all overflow-hidden rounded-2xl">
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6 space-y-3">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-secondary text-primary hover:bg-secondary/80 border-none font-bold text-[10px] uppercase">
                        {item.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{item.date}</span>
                    </div>
                    <h3 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                    <Link href="#" className="inline-flex items-center text-primary text-sm font-bold pt-2">
                      Selengkapnya <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex justify-center pt-8">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-10 rounded-full">
                Muat Lebih Banyak
              </Button>
            </div>
          </div>

          {/* Events Sidebar */}
          <aside className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Calendar className="text-primary h-6 w-6" />
                Agenda Mendatang
              </h2>
              <div className="space-y-4">
                {[
                  { title: "Xaverius Fun Run 2023", date: "12 Nov", location: "Kambang Iwak" },
                  { title: "Parenting Session: Digital Age", date: "15 Nov", location: "Aula Sekolah" },
                  { title: "Try Out Nasional Tahap 1", date: "20 Nov", location: "Ruang Kelas" },
                  { title: "Pentas Seni Akhir Tahun", date: "15 Des", location: "Jakabaring Sport City" },
                ].map((event, i) => (
                  <div key={i} className="p-5 bg-white border border-border/50 rounded-2xl space-y-3 hover:border-primary transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start">
                      <Badge className="bg-accent hover:bg-accent">{event.date}</Badge>
                    </div>
                    <h4 className="font-bold text-lg group-hover:text-primary">{event.title}</h4>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin size={12} className="text-primary" />
                      {event.location}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="bg-accent text-white border-none p-8 rounded-3xl relative overflow-hidden">
               <div className="absolute top-0 left-0 w-24 h-24 bg-white/10 rounded-full -translate-x-12 -translate-y-12"></div>
               <div className="relative z-10 space-y-4">
                <h3 className="text-xl font-bold">Berlangganan Newsletter</h3>
                <p className="text-sm opacity-90">Dapatkan update berita dan agenda sekolah langsung di email Anda.</p>
                <Input placeholder="Email Anda" className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus-visible:ring-white" />
                <Button className="w-full bg-white text-accent hover:bg-white/90 font-bold">Daftar Newsletter</Button>
               </div>
            </Card>
          </aside>
        </div>
      </section>
    </div>
  );
}
