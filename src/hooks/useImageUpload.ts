import { useState, useCallback } from 'react';
import { useProfile } from '../contexts/ProfileContext';

export const useImageUpload = (userId: string) => {
  const { uploadProfileImage } = useProfile();
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleImageUpload = useCallback(
    async (file: File) => {
      setUploading(true);
      setUploadError(null);

      try {
        const url = await uploadProfileImage(userId, file);
        return url;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to upload image';
        setUploadError(errorMessage);
        throw err;
      } finally {
        setUploading(false);
      }
    },
    [userId, uploadProfileImage]
  );

  return {
    handleImageUpload,
    uploading,
    uploadError,
  };
};
