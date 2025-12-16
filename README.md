# 👤 User Profile Management Module

A modern **User Profile Management Module** built with **React + TypeScript**, showcasing best practices in form handling, global state management, validation, and file uploads.

This project is ideal for **internships, frontend interviews, and portfolio demonstrations**.

---

## ✨ Features

### 🔐 Profile Management

* View user profile details
* Edit profile information with real-time validation
* Upload and preview profile image
* Persistent data storage using **Supabase**

### 📦 Tech Highlights

* **Formik** for form handling
* **Yup** for schema-based validation
* **Context API** for global state management
* **FormData** for image uploads
* **Custom Hooks** for reusable logic
* **Tailwind CSS** for modern UI

---

## 🧱 Tech Stack

| Category         | Technology        |
| ---------------- | ----------------- |
| Frontend         | React, TypeScript |
| Forms            | Formik, Yup       |
| State Management | Context API       |
| Styling          | Tailwind CSS      |
| Database         | Supabase          |
| File Upload      | FormData          |
| Icons            | Lucide React      |

---

## 🗄️ Database Setup (Supabase)

### Table: `profiles`

| Field     | Type   | Description         |
| --------- | ------ | ------------------- |
| id        | UUID   | Primary key         |
| name      | String | User full name      |
| email     | String | User email          |
| phone     | String | Contact number      |
| address   | Text   | Residential address |
| image_url | String | Profile image path  |

### Storage Bucket

* `profile-images`
* Stores uploaded profile pictures
* Secure read/write policies applied

---

## 📁 Project Structure

```bash
src/
├── components/
│   ├── ProfileCard.tsx
│   ├── ProfileImageUploader.tsx
│   └── Loader.tsx
│
├── context/
│   └── ProfileContext.tsx
│
├── hooks/
│   ├── useProfileForm.ts
│   └── useImageUpload.ts
│
├── pages/
│   ├── ViewProfile.tsx
│   └── EditProfile.tsx
│
├── services/
│   └── profileService.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

---

## 🧠 React Patterns Used

* `useState` → Local UI state
* `useEffect` → Fetch profile data on mount
* `useMemo` → Optimize derived profile data
* `useCallback` → Memoize handlers
* `Context API` → Global profile state

---

## ✅ Validation Rules (Yup)

| Field   | Rules                      |
| ------- | -------------------------- |
| Name    | Required, 2–50 characters  |
| Email   | Required, valid email      |
| Phone   | Required, min 10 digits    |
| Address | Required, min 5 characters |

---

## 🖼️ Image Upload Flow

1. User selects image
2. Preview shown using `URL.createObjectURL`
3. Image uploaded via `FormData`
4. Image stored in Supabase bucket
5. Image URL saved in profile record

---

## 🚀 Getting Started

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Configure Environment Variables

Create a `.env` file:

```env
VITE_SUPABASE_URL=your_supabase_db_url
VITE_SUPABASE_ANON_KEY=your_supabase_api_key
```

### 3️⃣ Run the App

```bash
npm run dev
```




## 🧪 Testing Checklist

* [x] Profile data loads correctly
* [x] Validation errors show in real time
* [x] Image preview works
* [x] Data persists after refresh
* [x] Responsive UI

---

