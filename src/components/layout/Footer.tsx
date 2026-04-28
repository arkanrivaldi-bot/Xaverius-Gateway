
import Link from "next/link";
import { GraduationCap, Mail, MapPin, Phone, Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="font-headline font-bold text-lg text-primary uppercase">SMA Xaverius 1</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Membangun generasi cerdas, berintegritas, dan berjiwa melayani sesuai visi Xaverius.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="p-2 bg-secondary rounded-full hover:bg-primary hover:text-white transition-all">
                <Instagram size={18} />
              </Link>
              <Link href="#" className="p-2 bg-secondary rounded-full hover:bg-primary hover:text-white transition-all">
                <Facebook size={18} />
              </Link>
              <Link href="#" className="p-2 bg-secondary rounded-full hover:bg-primary hover:text-white transition-all">
                <Youtube size={18} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-foreground">Tautan Cepat</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">Profil Sekolah</Link></li>
              <li><Link href="/academics" className="text-muted-foreground hover:text-primary transition-colors">Program Studi</Link></li>
              <li><Link href="/admissions" className="text-muted-foreground hover:text-primary transition-colors">Penerimaan Siswa</Link></li>
              <li><Link href="/news" className="text-muted-foreground hover:text-primary transition-colors">Agenda Sekolah</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-foreground">Layanan Siswa</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">E-Learning</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Perpustakaan Digital</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Alumni</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Konseling</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-foreground">Kontak Kami</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 shrink-0 text-primary" />
                <span>Jl. Bangau No. 60, Palembang, Sumatera Selatan</span>
              </li>
              <li className="flex gap-3 text-muted-foreground">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <span>(0711) 358470</span>
              </li>
              <li className="flex gap-3 text-muted-foreground">
                <Mail className="h-5 w-5 shrink-0 text-primary" />
                <span>info@xaverius1.sch.id</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} SMA Xaverius 1 Palembang. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-muted-foreground">
            <Link href="#" className="hover:text-primary">Syarat & Ketentuan</Link>
            <Link href="#" className="hover:text-primary">Kebijakan Privasi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
