import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export async function POST(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const filename = searchParams.get("filename");

    if (!filename) {
      return NextResponse.json({ error: "Missing filename" }, { status: 400 });
    }

    // Verificar se o token do Vercel Blob está configurado
    const token = process.env.BLOB_READ_WRITE_TOKEN;
    if (!token) {
      console.error("BLOB_READ_WRITE_TOKEN não encontrado nas variáveis de ambiente");
      return NextResponse.json(
        { error: "BLOB_READ_WRITE_TOKEN não configurado" },
        { status: 500 }
      );
    }

    // Verificar se as variáveis do Firebase estão configuradas
    const firebaseConfig = {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    };
    
    if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
      console.error("Variáveis do Firebase não configuradas corretamente");
      return NextResponse.json(
        { error: "Configuração do Firebase incompleta" },
        { status: 500 }
      );
    }

    // Fazer upload para o Vercel Blob
    const blob = await put(filename, request.body!, {
      access: "public",
      token,
    });

    // Salvar referência no Firestore
    await addDoc(collection(db, "images"), {
      filename,
      url: blob.url,
      pathname: blob.pathname,
      createdAt: new Date(),
    });

    return NextResponse.json(blob);
  } catch (error: any) {
    console.error("Upload error:", error);
    // Retornar mensagem de erro mais detalhada
    const errorMessage = error.message || "Erro desconhecido ao fazer upload";
    return NextResponse.json(
      { error: errorMessage, details: error.toString() },
      { status: 500 }
    );
  }
}
