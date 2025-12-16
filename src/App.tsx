import { useState, useEffect } from 'react';
import { ProfileProvider, useProfile } from './contexts/ProfileContext';
import { ViewProfile } from './pages/ViewProfile';
import { EditProfile } from './pages/EditProfile';

const DEMO_USER_ID = 'demo-user-123';

function ProfileApp() {
  const [isEditing, setIsEditing] = useState(false);
  const { fetchProfile } = useProfile();

  useEffect(() => {
    fetchProfile(DEMO_USER_ID);
  }, [fetchProfile]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <>
      {isEditing ? (
        <EditProfile
          userId={DEMO_USER_ID}
          onCancel={handleCancel}
          onSave={handleSave}
        />
      ) : (
        <ViewProfile onEdit={handleEdit} />
      )}
    </>
  );
}

function App() {
  return (
    <ProfileProvider>
      <ProfileApp />
    </ProfileProvider>
  );
}

export default App;
