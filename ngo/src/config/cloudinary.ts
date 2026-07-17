import { v2 as cloudinary } from 'cloudinary';

if (!process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET || !process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME) {
  throw new Error('Cloudinary configuration is incomplete in environment variables');
}

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export const CLOUDINARY_CONFIG = {
  FOLDER: process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER || 'ngo-platform',
  MAX_FILE_SIZE: 5242880, // 5MB
  ALLOWED_FORMATS: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'pdf'],
  TRANSFORMATIONS: {
    AVATAR: {
      width: 300,
      height: 300,
      crop: 'fill' as const,
      quality: 'auto' as const,
      fetch_format: 'auto' as const,
    },
    THUMBNAIL: {
      width: 200,
      height: 200,
      crop: 'fill' as const,
      quality: 'auto' as const,
    },
    DOCUMENT: {
      quality: 'auto' as const,
      fetch_format: 'auto' as const,
    },
  },
};

export async function uploadToCloudinary(
  file: Buffer,
  fileName: string,
  folder: string = CLOUDINARY_CONFIG.FOLDER
): Promise<any> {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: fileName,
        overwrite: false,
        resource_type: 'auto',
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    uploadStream.end(file);
  });
}

export function getCloudinaryUrl(publicId: string, transforms?: Record<string, any>): string {
  return cloudinary.url(publicId, {
    secure: true,
    ...transforms,
  });
}

export default cloudinary;
