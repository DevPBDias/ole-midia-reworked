"use client";
import { useImages } from "@/context/ImageContext";

export default function Gallery() {
  const { images, loading, removeImage } = useImages();

  if (loading) return <p>Carregando imagens...</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
      {images.map((img) => (
        <div key={img.id} className="relative">
          <img src={img.url} alt={img.filename} className="rounded-lg shadow" />
          <button
            onClick={() => img.id && removeImage(img.id)}
            className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 text-xs rounded"
          >
            Excluir
          </button>
        </div>
      ))}
    </div>
  );
}
