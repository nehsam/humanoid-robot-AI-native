import React, { useState, useEffect } from 'react';
import styles from './TranslateButton.module.css';

interface Props {
  // Optional: for backwards compatibility
  content?: string;
  onContentUpdate?: (newContent: string) => void;
}

// Supported languages
const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'ur', name: 'اردو', flag: '🇵🇰' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
];

export default function TranslateButton({ content, onContentUpdate }: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const [currentLang, setCurrentLang] = useState('en');
  const [showMenu, setShowMenu] = useState(false);
  const [translationCache, setTranslationCache] = useState<Map<string, Map<string, string>>>(new Map());

  useEffect(() => {
    // Load saved language preference
    try {
      const saved = localStorage.getItem('preferred_language');
      if (saved) setCurrentLang(saved);
    } catch (e) {
      console.error('Failed to load language preference:', e);
    }
  }, []);

  // Check if we're on a tutorial/docs page
  const isDocsPage = (): boolean => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname;
    return path.includes('/docs/') || path.includes('/week-') || path.includes('/intro');
  };

  // Find all translatable elements on the page
  const findTranslatableElements = (): HTMLElement[] => {
    if (typeof window === 'undefined') return [];

    // Find the main content container
    const docRootSelectors = [
      '.theme-doc-markdown',
      '.markdown',
      'article.markdown',
      '.docItemWrapper article',
      '[class*="docItemContainer"] article',
    ];

    let root: Element | null = null;
    for (const selector of docRootSelectors) {
      root = document.querySelector(selector);
      if (root) break;
    }

    if (!root) {
      console.warn('Could not find documentation root');
      return [];
    }

    // Select translatable elements (excluding code blocks)
    const candidates = Array.from(
      root.querySelectorAll('h1, h2, h3, h4, h5, h6, p, li, td, th, blockquote, figcaption, .admonition-heading, .admonition-content')
    ).filter(el => {
      // Exclude elements inside code blocks or pre tags
      const htmlEl = el as HTMLElement;
      if (htmlEl.closest('pre') || htmlEl.closest('code')) return false;
      if (htmlEl.closest('.language-')) return false;
      if (htmlEl.classList.contains('prism-code')) return false;
      
      // Exclude navigation, buttons, etc.
      if (htmlEl.closest('nav') || htmlEl.closest('.pagination')) return false;
      if (htmlEl.tagName === 'BUTTON' || htmlEl.tagName === 'A') return false;
      
      // Must have text content
      const text = htmlEl.textContent?.trim();
      if (!text || text.length < 3) return false;
      
      return true;
    });

    return candidates as HTMLElement[];
  };

  // Translate a single element
  const translateElement = async (element: HTMLElement, targetLang: string): Promise<void> => {
    const originalText = element.dataset.originalText || element.textContent?.trim() || '';
    if (!originalText) return;

    // Save original text if not already saved
    if (!element.dataset.originalText) {
      element.dataset.originalText = originalText;
    }

    // Check cache first
    const cacheKey = `${originalText}-${targetLang}`;
    if (translationCache.has(cacheKey)) {
      const cached = translationCache.get(cacheKey);
      if (cached) {
        element.textContent = cached.get(targetLang) || originalText;
        return;
      }
    }

    // Call translation API
    try {
      const response = await fetch('http://localhost:8000/api/translation/translate', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: originalText,
          target_language: targetLang,
          source_language: 'en'
        }),
      });

      if (!response.ok) {
        throw new Error(`Translation API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.translated_text) {
        element.textContent = data.translated_text;
        
        // Cache the translation
        if (!translationCache.has(cacheKey)) {
          const langMap = new Map();
          langMap.set(targetLang, data.translated_text);
          translationCache.set(cacheKey, langMap);
        }
      }
    } catch (error) {
      console.error('Translation error for element:', error);
      // Keep original text on error
    }
  };

  // Translate entire page
  const translatePage = async (targetLang: string) => {
    if (!isDocsPage()) {
      alert('Translation is only available on tutorial pages.');
      return;
    }

    if (targetLang === 'en') {
      // Restore original text
      restoreOriginalText();
      return;
    }

    setIsLoading(true);

    try {
      const elements = findTranslatableElements();
      
      if (elements.length === 0) {
        alert('No translatable content found on this page.');
        return;
      }

      console.log(`Translating ${elements.length} elements to ${targetLang}...`);

      // Show progress
      let translated = 0;
      const total = elements.length;

      // Translate in batches to avoid overwhelming the API
      const batchSize = 5;
      for (let i = 0; i < elements.length; i += batchSize) {
        const batch = elements.slice(i, i + batchSize);
        
        await Promise.all(
          batch.map(async (el) => {
            await translateElement(el, targetLang);
            translated++;
            
            // Update progress (optional: show in UI)
            if (translated % 10 === 0) {
              console.log(`Progress: ${translated}/${total}`);
            }
          })
        );

        // Small delay between batches to be nice to the API
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      console.log('Translation complete!');
      
      // Mark page as translated
      document.body.dataset.translatedTo = targetLang;
      
    } catch (error) {
      console.error('Page translation error:', error);
      alert('Error translating page. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Restore original English text
  const restoreOriginalText = () => {
    const elements = document.querySelectorAll('[data-original-text]');
    
    elements.forEach(el => {
      const htmlEl = el as HTMLElement;
      const original = htmlEl.dataset.originalText;
      
      if (original) {
        htmlEl.textContent = original;
      }
    });

    delete document.body.dataset.translatedTo;
    console.log('Restored original text');
  };

  // Handle language selection
  const handleLanguageSelect = async (langCode: string) => {
    setShowMenu(false);
    
    if (langCode === currentLang) {
      return; // Already in this language
    }

    setCurrentLang(langCode);
    
    // Save preference
    try {
      localStorage.setItem('preferred_language', langCode);
    } catch (e) {
      console.error('Failed to save language preference:', e);
    }

    // Translate the page
    await translatePage(langCode);
  };

  // Get current language display name
  const getCurrentLanguage = () => {
    return LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0];
  };

  return (
    <div className={styles.translateContainer}>
      <button
        className={styles.translateButton}
        onClick={() => setShowMenu(!showMenu)}
        disabled={isLoading}
        aria-expanded={showMenu}
        aria-label="Select language"
      >
        <span className={styles.flag}>{getCurrentLanguage().flag}</span>
        <span className={styles.langName}>{getCurrentLanguage().name}</span>
        <svg 
          className={`${styles.chevron} ${showMenu ? styles.chevronUp : ''}`}
          width="12" 
          height="12" 
          viewBox="0 0 12 12"
        >
          <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      </button>

      {isLoading && (
        <div className={styles.loadingOverlay}>
          <div className={styles.spinner}></div>
          <span>Translating...</span>
        </div>
      )}

      {showMenu && (
        <div className={styles.languageMenu} role="menu">
          {LANGUAGES.map(lang => (
            <button
              key={lang.code}
              className={`${styles.languageOption} ${
                currentLang === lang.code ? styles.activeLanguage : ''
              }`}
              onClick={() => handleLanguageSelect(lang.code)}
              disabled={isLoading}
              role="menuitem"
            >
              <span className={styles.optionFlag}>{lang.flag}</span>
              <span className={styles.optionName}>{lang.name}</span>
              {currentLang === lang.code && (
                <svg className={styles.checkmark} width="16" height="16" viewBox="0 0 16 16">
                  <path d="M2 8L6 12L14 4" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
              )}
            </button>
          ))}
        </div>
      )}

      {!isDocsPage() && (
        <div className={styles.hint}>
          Translation available on tutorial pages only
        </div>
      )}
    </div>
  );
}