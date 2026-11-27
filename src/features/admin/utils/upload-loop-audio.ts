import { Upload } from "tus-js-client";

type UploadLoopAudioParams = {
  file: File;
  path: string;
  token: string;
  onProgress?: (percentage: number) => void;
};

export function uploadLoopAudio({
  file,
  path,
  token,
  onProgress,
}: UploadLoopAudioParams): Promise<void> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !publishableKey) {
    throw new Error("Supabase configuration is incomplete.");
  }

  const projectRef = new URL(supabaseUrl).hostname.split(".")[0];

  const endpoint = `https://${projectRef}.storage.supabase.co/storage/v1/upload/resumable/sign`;

  return new Promise((resolve, reject) => {
    const upload = new Upload(file, {
      endpoint,

      headers: {
        apikey: publishableKey,
        "x-signature": token,
      },

      metadata: {
        bucketName: "product-media",
        objectName: path,
        contentType: file.type || "application/octet-stream",
        cacheControl: "3600",
      },

      chunkSize: 6 * 1024 * 1024,

      retryDelays: [0, 3000, 5000, 10000, 20000],

      uploadDataDuringCreation: true,
      removeFingerprintOnSuccess: true,

      onError(error) {
        reject(error);
      },

      onProgress(bytesUploaded, bytesTotal) {
        const percentage = Math.round((bytesUploaded / bytesTotal) * 100);

        onProgress?.(percentage);
      },

      onSuccess() {
        resolve();
      },
    });

    upload.start();
  });
}
