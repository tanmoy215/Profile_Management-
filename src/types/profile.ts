export interface Profile {
  id: string;
  user_id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  profile_image_url: string;
  created_at: string;
  updated_at: string;
}

export interface ProfileFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
}
