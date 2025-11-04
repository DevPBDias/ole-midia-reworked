"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

interface ImageData {
  id?: string;
  url: string;
  pathname: string;
  filename?: string;
}

interface ImageContextProps {
  images: ImageData[];
  addImage: (image: ImageData) => Promise<void>;
  removeImage: (id: string) => Promise<void>;
  refreshImages: () => Promise<void>;
  loading: boolean;
}

const ImageContext = createContext<ImageContextProps>({} as ImageContextProps);

export function ImageProvider({ children }: { children: React.ReactNode }) {
  const [images, setImages] = useState<ImageData[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshImages = async () => {
    setLoading(true);
    const querySnapshot = await getDocs(collection(db, "images"));
    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as ImageData[];
    setImages(data);
    setLoading(false);
  };

  useEffect(() => {
    refreshImages();
  }, []);

  const addImage = async (image: ImageData) => {
    await addDoc(collection(db, "images"), image);
    await refreshImages();
  };

  const removeImage = async (id: string) => {
    await deleteDoc(doc(db, "images", id));
    await refreshImages();
  };

  return (
    <ImageContext.Provider
      value={{ images, addImage, removeImage, refreshImages, loading }}
    >
      {children}
    </ImageContext.Provider>
  );
}

export const useImages = () => useContext(ImageContext);
