
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function GalleryPage() {
  return (
    <div className="pb-20 space-y-20">
      {/* Header */}
      <section className="bg-primary text-white py-24">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-5xl font-bold">Galeri Sekolah</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Melihat lebih dekat aktivitas harian, prestasi, dan fasilitas yang ada di SMA Xaverius 1 Palembang.
          </p>
        </div>
      </section>

      {/* Masonry-style Grid */}
      <section className="container mx-auto px-4">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {PlaceHolderImages.map((image, i) => (
            <div key={i} className="relative group overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all break-inside-avoid">
              <Image
                src={image.imageUrl}
                alt={image.description}
                width={800}
                height={600}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                <p className="font-bold text-lg mb-1">{image.description}</p>
                <p className="text-xs opacity-80 uppercase tracking-widest">{image.imageHint}</p>
              </div>
            </div>
          ))}
          {/* Add some more to fill space */}
          {[1,2,3,4,5].map((idx) => (
             <div key={`extra-${idx}`} className="relative group overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all break-inside-avoid">
              <Image
                src={`https://picsum.photos/seed/gallery-${idx}/800/${idx % 2 === 0 ? '1000' : '600'}`}
                alt="School Activity"
                width={800}
                height={600}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                <p className="font-bold text-lg mb-1">Momen Kebersamaan Xaverian</p>
                <p className="text-xs opacity-80 uppercase tracking-widest">School Life</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video Highlight (Placeholder) */}
      <section className="bg-secondary/30 py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl font-bold text-primary">Profil Video</h2>
            <p className="text-muted-foreground">Saksikan keseruan belajar di SMA Xaverius 1 melalui lensa video.</p>
          </div>
          <div className="aspect-video relative rounded-3xl overflow-hidden shadow-2xl bg-black group cursor-pointer">
            <Image
              src="https://picsum.photos/seed/video-thumb/1200/675"
              alt="Video Thumbnail"
              fill
              className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-primary/90 text-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                <div className="ml-1 w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent"></div>
              </div>
            </div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h4 className="text-2xl font-bold mb-2">Tur Kampus & Aktivitas Siswa</h4>
              <p className="opacity-80">Durasi: 03:45</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
