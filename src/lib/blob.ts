import { put, del } from "@vercel/blob";

export async function uploadToBlob(file: File, token: string) {
  const uniqueName = `${Date.now()}-${file.name}`;
  return await put(uniqueName, file, { access: "public", token });
}

export async function deleteFromBlob(pathname: string, token: string) {
  return await del(pathname, { token });
}
