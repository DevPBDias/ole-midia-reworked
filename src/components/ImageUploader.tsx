// src/components/ImageUploader.tsx
"use client";

import { useRef } from "react";
import { useImages } from "@/context/ImageContext";

export default function ImageUploader() {
  const inputFileRef = useRef<HTMLInputElement>(null);
  const { addImage } = useImages();

  const handleUpload = async (event: React.FormEvent) => {
    event.preventDefault();
    const file = inputFileRef.current?.files?.[0];
    if (!file) return;

    const res = await fetch(`/api/upload?filename=${file.name}`, {
      method: "POST",
      body: file,
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Upload error:", errorText);
      alert("Erro ao enviar imagem!");
      return;
    }

    const data = await res.json();
    addImage({ url: data.url, pathname: data.pathname });
  };

  return (
    <form onSubmit={handleUpload} className="flex flex-col items-center gap-4">
      <input ref={inputFileRef} type="file" accept="image/*" required />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Upload
      </button>
    </form>
  );
}
