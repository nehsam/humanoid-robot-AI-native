import React, { useState } from 'react';
import styles from './PersonalizeButton.module.css';

interface Props {
  content: string;
  onContentUpdate: (newContent: string) => void;
}

export default function PersonalizeButton({ content, onContentUpdate }: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);

  const handlePersonalize = async () => {
    // Check if user is logged in
    const token = localStorage.getItem('auth_token');
    if (!token) {
      alert('Please sign in to personalize content');
      return;
    }

    // Get user profile from token (simplified - in production decode JWT)
    const storedProfile = localStorage.getItem('user_profile');
    if (!storedProfile) {
      alert('Please complete your profile setup');
      return;
    }

    const profile = JSON.parse(storedProfile);
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/personalization/personalize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: content,
          software_background: profile.software_background || 'intermediate',
          hardware_background: profile.hardware_background || 'none'
        })
      });

      if (!response.ok) {
        throw new Error('Failed to personalize');
      }

      const data = await response.json();
      onContentUpdate(data.personalized_content);
      
      // Show success message
      alert('✨ Content personalized for your background!');
      
    } catch (error) {
      console.error('Personalization error:', error);
      alert('Error personalizing content. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      className={styles.personalizeButton}
      onClick={handlePersonalize}
      disabled={isLoading}
    >
      {isLoading ? (
        <>⏳ Personalizing...</>
      ) : (
        <>✨ Personalize for Me</>
      )}
    </button>
  );
}