import { useCallback } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import { ProfileFormData } from '../types/profile';

export const useProfileForm = (userId: string) => {
  const { updateProfile, loading, error } = useProfile();

  const handleSubmit = useCallback(
    async (values: ProfileFormData) => {
      try {
        await updateProfile(userId, values);
        return true;
      } catch (err) {
        console.error('Error submitting profile:', err);
        return false;
      }
    },
    [userId, updateProfile]
  );

  return {
    handleSubmit,
    loading,
    error,
  };
};
