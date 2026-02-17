import api from "./api";

/**
 * CV'den PDF oluştur
 */
export async function generatePdf(cvId: string): Promise<Blob> {
  const response = await api.post<Blob>(
    "/pdf/generate",
    { cvId },
    {
      responseType: "blob",
    }
  );

  return response.data;
}

/**
 * PDF indir
 */
export function downloadPdf(
  blob: Blob,
  fileName: string = "cv.pdf"
): void {
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}