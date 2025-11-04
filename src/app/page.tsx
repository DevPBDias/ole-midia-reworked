import { ImageProvider } from "@/context/ImageContext";
import ImageUploader from "@/components/ImageUploader";
import Gallery from "@/components/ImageGallery";

export default function Page() {
  return (
    <ImageProvider>
      <div className="max-w-2xl mx-auto py-12 text-center">
        <h1 className="text-2xl font-semibold mb-6">
          📸 Gerenciador de Imagens
        </h1>
        <ImageUploader />
        <Gallery />
      </div>
    </ImageProvider>
  );
}
