import { StrictMode, useEffect } from 'react'
import './i18n'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Screenshot Protection
const ScreenshotProtection = () => {
  useEffect(() => {
    // Disable right-click context menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // Disable keyboard shortcuts for screenshots and screen recording
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent PrintScreen, Cmd+Shift+3/4/5 (Mac), Windows+Shift+S, etc.
      if (
        e.key === 'PrintScreen' ||
        (e.metaKey && e.shiftKey && ['3', '4', '5'].includes(e.key)) ||
        (e.key === 's' && e.metaKey && e.shiftKey) ||
        (e.key === 'S' && e.shiftKey && e.metaKey) ||
        // Prevent Cmd+Shift+R (Mac screen recording)
        (e.metaKey && e.shiftKey && e.key === 'r') ||
        (e.metaKey && e.shiftKey && e.key === 'R') ||
        // Prevent Windows+G (Game Bar/Screen Recording)
        (e.key === 'g' && e.metaKey) ||
        (e.key === 'G' && e.metaKey) ||
        // Prevent F12 (DevTools)
        e.key === 'F12' ||
        // Prevent Ctrl+Shift+I (DevTools)
        (e.ctrlKey && e.shiftKey && e.key === 'I') ||
        (e.ctrlKey && e.shiftKey && e.key === 'i')
      ) {
        e.preventDefault();
        return false;
      }
    };

    // Detect screenshot attempts
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // User might be taking a screenshot
        console.warn('Screenshot attempt detected');
      }
    };

    // Prevent drag and drop
    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
      return false;
    };

    // Prevent copy
    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      return false;
    };

    // Add security attributes
    document.body.setAttribute('data-no-screenshot', 'true');
    document.body.style.webkitUserSelect = 'none';
    document.body.style.userSelect = 'none';
    
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('copy', handleCopy);

    // Disable developer tools detection
    const detectDevTools = () => {
      const threshold = 160;
      if (
        window.outerWidth - window.innerWidth > threshold ||
        window.outerHeight - window.innerHeight > threshold
      ) {
        console.warn('Developer tools detected');
      }
    };

    const devToolsInterval = setInterval(detectDevTools, 1000);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('copy', handleCopy);
      clearInterval(devToolsInterval);
    };
  }, []);

  return null;
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ScreenshotProtection />
    <App />
  </StrictMode>,
)
