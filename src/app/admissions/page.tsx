
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, Info, Send, FileText, UserPlus, HelpCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdmissionsPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Pertanyaan Terkirim!",
        description: "Terima kasih, tim kami akan segera menghubungi Anda melalui email.",
      });
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="pb-20 space-y-24">
      {/* Header */}
      <section className="bg-primary text-white py-24">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-5xl font-bold">Penerimaan Siswa Baru</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Bergabunglah dengan komunitas pembelajar terbaik. Pendaftaran Tahun Ajaran 2024/2025 telah dibuka!
          </p>
        </div>
      </section>

      {/* Process & Requirements */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <Tabs defaultValue="syarat" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-secondary h-12">
                <TabsTrigger value="syarat" className="text-lg font-bold">Persyaratan</TabsTrigger>
                <TabsTrigger value="alur" className="text-lg font-bold">Alur Pendaftaran</TabsTrigger>
              </TabsList>
              
              <TabsContent value="syarat" className="space-y-8 animate-in fade-in duration-500">
                <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-6">
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <FileText className="text-primary" />
                    Dokumen yang Dibutuhkan
                  </h3>
                  <ul className="space-y-4">
                    {[
                      "FC Ijazah SMP/MTS yang telah dilegalisir (2 lembar)",
                      "FC SKHUN yang telah dilegalisir (2 lembar)",
                      "FC Akta Kelahiran & Kartu Keluarga",
                      "Pas Foto 3x4 (4 lembar) latar belakang merah",
                      "Surat Keterangan Kelakuan Baik dari Sekolah Asal",
                      "FC Rapor Semester 1 - 5 (khusus jalur prestasi)",
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3 items-start text-muted-foreground">
                        <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                        <span className="text-lg">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-primary/5 p-8 rounded-2xl border border-primary/20 flex gap-4">
                  <Info className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-primary mb-1 text-lg">Catatan Penting</h4>
                    <p className="text-muted-foreground">Calon siswa diharapkan mengenakan seragam sekolah asal lengkap saat melakukan verifikasi dokumen di lokasi pendaftaran.</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="alur" className="space-y-8 animate-in fade-in duration-500">
                <div className="relative space-y-10 pl-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-primary/20">
                  {[
                    { step: "1", title: "Registrasi Online", desc: "Isi formulir pendaftaran melalui portal resmi Xaverius Gateway." },
                    { step: "2", title: "Pembayaran", desc: "Lakukan pembayaran biaya pendaftaran sebesar Rp. 250.000." },
                    { step: "3", title: "Verifikasi Berkas", desc: "Serahkan dokumen fisik ke bagian administrasi sekolah." },
                    { step: "4", title: "Tes Seleksi", desc: "Mengikuti tes akademik, psikotes, dan wawancara orang tua." },
                    { step: "5", title: "Pengumuman", desc: "Hasil seleksi akan diumumkan melalui portal dan email." },
                    { step: "6", title: "Daftar Ulang", desc: "Penyelesaian administrasi bagi siswa yang dinyatakan lolos." },
                  ].map((step, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-[29px] top-0 w-6 h-6 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center border-4 border-white">
                        {step.step}
                      </div>
                      <h4 className="font-bold text-xl mb-1">{step.title}</h4>
                      <p className="text-muted-foreground">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <aside className="space-y-8">
            <Card className="border-none shadow-xl bg-white overflow-hidden">
              <CardHeader className="bg-primary text-white">
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="h-5 w-5" />
                  Daftar Sekarang
                </CardTitle>
                <CardDescription className="text-primary-foreground/70">Mulai perjalananmu hari ini.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <p className="text-sm text-muted-foreground">
                  Ingin segera bergabung? Klik tombol di bawah untuk menuju portal pendaftaran online kami.
                </p>
                <Button className="w-full bg-accent hover:bg-accent/90 text-white py-6 font-bold" size="lg">
                  Portal Pendaftaran
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-primary" />
                  FAQ Singkat
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h5 className="text-sm font-bold">Kapan pendaftaran ditutup?</h5>
                  <p className="text-xs text-muted-foreground">Gelombang pertama ditutup pada 31 Maret 2024.</p>
                </div>
                <div className="space-y-2">
                  <h5 className="text-sm font-bold">Apakah ada beasiswa?</h5>
                  <p className="text-xs text-muted-foreground">Ya, tersedia beasiswa prestasi akademik dan non-akademik.</p>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="bg-secondary/30 py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl font-bold text-primary">Formulir Pertanyaan</h2>
            <p className="text-muted-foreground">Belum menemukan jawaban yang Anda cari? Kirimkan pertanyaan Anda melalui formulir di bawah ini.</p>
          </div>
          <Card className="border-none shadow-2xl p-4 md:p-10">
            <CardContent>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input id="name" required placeholder="Contoh: Budi Santoso" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Alamat Email</Label>
                  <Input id="email" type="email" required placeholder="budi@email.com" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="subject">Subjek</Label>
                  <Input id="subject" required placeholder="Tanya tentang beasiswa / Fasilitas / dsb" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="message">Pesan / Pertanyaan</Label>
                  <Textarea id="message" required placeholder="Tuliskan pertanyaan Anda secara detail di sini..." className="min-h-[150px]" />
                </div>
                <div className="md:col-span-2">
                  <Button disabled={isSubmitting} type="submit" className="w-full bg-primary hover:bg-primary/90 py-6 text-lg font-bold">
                    {isSubmitting ? "Mengirim..." : (
                      <>
                        Kirim Pertanyaan <Send className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
