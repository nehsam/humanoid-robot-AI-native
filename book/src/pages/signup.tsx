import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './auth.module.css';

export default function SignUp(): React.ReactElement {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    
    // Step 2: Background
    softwareBackground: [] as string[],
    hardwareBackground: [] as string[],
    experienceLevel: 'beginner',
    learningGoals: [] as string[],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const softwareOptions = [
    'Python', 'JavaScript', 'C++', 'Java', 'ROS', 'TensorFlow', 'PyTorch', 'React', 'Node.js', 'Other'
  ];

  const hardwareOptions = [
    'Arduino', 'Raspberry Pi', 'NVIDIA Jetson', 'Microcontrollers', 'Sensors', 'Actuators', 'None', 'Other'
  ];

  const learningGoalOptions = [
    'Build autonomous robots',
    'Master ROS 2',
    'Deploy AI models',
    'Computer vision',
    'Path planning',
    'Humanoid development',
    'Career in robotics',
    'Research'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (step === 1) {
      // Validate password match
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      setError('');
      setStep(2);
      return;
    }

    // Step 2: Submit to backend
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Signup failed');
      }

      const data = await response.json();
      
      // Store token
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('userProfile', JSON.stringify({
        softwareBackground: formData.softwareBackground,
        hardwareBackground: formData.hardwareBackground,
        experienceLevel: formData.experienceLevel,
        learningGoals: formData.learningGoals,
      }));
      
      // Redirect to course
      window.location.href = '/docs/intro';
      
    } catch (err) {
      setError('Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const toggleArrayOption = (field: 'softwareBackground' | 'hardwareBackground' | 'learningGoals', value: string) => {
    const current = formData[field];
    if (current.includes(value)) {
      setFormData({
        ...formData,
        [field]: current.filter(item => item !== value)
      });
    } else {
      setFormData({
        ...formData,
        [field]: [...current, value]
      });
    }
  };

  return (
    <Layout
      title="Sign Up"
      description="Create your Physical AI account">
      <div className={styles.authContainer}>
        <div className={styles.authBackground}>
          <div className={styles.gridOverlay}></div>
          <div className={styles.glowEffect}></div>
        </div>

        <div className={styles.authContent}>
          <div className={styles.authCard}>
            {/* Progress Indicator */}
            <div className={styles.progressBar}>
              <div 
                className={styles.progressFill} 
                style={{ width: `${(step / 2) * 100}%` }}
              ></div>
            </div>

            {/* Header */}
            <div className={styles.authHeader}>
              <div className={styles.iconContainer}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" 
                    stroke="currentColor" strokeWidth="2"/>
                  <circle cx="8.5" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                  <path d="M20 8V14M23 11H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <h1 className={styles.authTitle}>
                {step === 1 ? 'Create Account' : 'Tell Us About You'}
              </h1>
              <p className={styles.authSubtitle}>
                {step === 1 
                  ? 'Join thousands learning Physical AI' 
                  : 'Help us personalize your experience'}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className={styles.authForm}>
              {error && (
                <div className={styles.errorMessage}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    <path d="M12 8V12M12 16H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              {step === 1 && (
                <>
                  <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>Full Name</label>
                    <div className={styles.inputWrapper}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={styles.inputIcon}>
                        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
                        <path d="M6 21V19C6 17.3431 7.34315 16 9 16H15C16.6569 16 18 17.3431 18 19V21" 
                          stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={styles.input}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>Email Address</label>
                    <div className={styles.inputWrapper}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={styles.inputIcon}>
                        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                        <path d="M3 7L12 13L21 7" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        className={styles.input}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="password" className={styles.label}>Password</label>
                    <div className={styles.inputWrapper}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={styles.inputIcon}>
                        <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2"/>
                        <path d="M12 15V17M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11" 
                          stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        className={styles.input}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="confirmPassword" className={styles.label}>Confirm Password</label>
                    <div className={styles.inputWrapper}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={styles.inputIcon}>
                        <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2"/>
                        <path d="M12 15V17M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11" 
                          stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="••••••••"
                        className={styles.input}
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Software Background</label>
                    <div className={styles.chipGroup}>
                      {softwareOptions.map(option => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleArrayOption('softwareBackground', option)}
                          className={`${styles.chip} ${
                            formData.softwareBackground.includes(option) ? styles.chipActive : ''
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Hardware Experience</label>
                    <div className={styles.chipGroup}>
                      {hardwareOptions.map(option => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleArrayOption('hardwareBackground', option)}
                          className={`${styles.chip} ${
                            formData.hardwareBackground.includes(option) ? styles.chipActive : ''
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="experienceLevel" className={styles.label}>Experience Level</label>
                    <select
                      id="experienceLevel"
                      name="experienceLevel"
                      value={formData.experienceLevel}
                      onChange={handleChange}
                      className={styles.select}
                    >
                      <option value="beginner">Beginner - New to robotics</option>
                      <option value="intermediate">Intermediate - Some experience</option>
                      <option value="advanced">Advanced - Solid foundation</option>
                      <option value="expert">Expert - Professional level</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Learning Goals</label>
                    <div className={styles.chipGroup}>
                      {learningGoalOptions.map(option => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleArrayOption('learningGoals', option)}
                          className={`${styles.chip} ${
                            formData.learningGoals.includes(option) ? styles.chipActive : ''
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className={styles.buttonGroup}>
                {step === 2 && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className={styles.backButton}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    Back
                  </button>
                )}
                
                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <div className={styles.spinner}></div>
                      <span>Creating account...</span>
                    </>
                  ) : (
                    <>
                      <span>{step === 1 ? 'Continue' : 'Create Account'}</span>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12H19M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Footer */}
            <div className={styles.authFooter}>
              <p>
                Already have an account?{' '}
                <Link to="/login" className={styles.link}>
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          {/* Side Info */}
          <div className={styles.authInfo}>
            <div className={styles.infoContent}>
              <h2 className={styles.infoTitle}>Why Sign Up?</h2>
              <ul className={styles.infoList}>
                <li>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <span>Personalized learning experience</span>
                </li>
                <li>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <span>AI-powered content adaptation</span>
                </li>
                <li>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <span>Progress tracking & certificates</span>
                </li>
                <li>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <span>Access to community forums</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}