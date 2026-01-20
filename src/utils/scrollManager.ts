// Scroll Position Manager
// Preserves scroll positions across navigation and chat interactions

interface ScrollPosition {
  position: number;
  timestamp: number;
}

interface ChatScrollPosition {
  [chatId: string]: ScrollPosition;
}

class ScrollManager {
  private pageScrollPositions: Map<string, ScrollPosition> = new Map();
  private chatScrollPositions: ChatScrollPosition = {};
  private readonly SCROLL_MEMORY_DURATION = 30 * 60 * 1000; // 30 minutes

  // Save scroll position for a page
  savePageScroll(pageKey: string, position: number): void {
    this.pageScrollPositions.set(pageKey, {
      position,
      timestamp: Date.now()
    });
  }

  // Get scroll position for a page
  getPageScroll(pageKey: string): number | null {
    const saved = this.pageScrollPositions.get(pageKey);
    if (!saved) return null;

    // Check if position is still valid (within memory duration)
    if (Date.now() - saved.timestamp > this.SCROLL_MEMORY_DURATION) {
      this.pageScrollPositions.delete(pageKey);
      return null;
    }

    return saved.position;
  }

  // Save scroll position for a specific chat
  saveChatScroll(chatId: string, position: number): void {
    this.chatScrollPositions[chatId] = {
      position,
      timestamp: Date.now()
    };
    
    // Persist to localStorage for cross-session restoration
    try {
      localStorage.setItem('chatScrollPositions', JSON.stringify(this.chatScrollPositions));
    } catch (e) {
      console.warn('Failed to persist chat scroll positions:', e);
    }
  }

  // Get scroll position for a specific chat
  getChatScroll(chatId: string): number | null {
    // Try to load from localStorage first
    if (Object.keys(this.chatScrollPositions).length === 0) {
      try {
        const stored = localStorage.getItem('chatScrollPositions');
        if (stored) {
          this.chatScrollPositions = JSON.parse(stored);
        }
      } catch (e) {
        console.warn('Failed to load chat scroll positions:', e);
      }
    }

    const saved = this.chatScrollPositions[chatId];
    if (!saved) return null;

    // Check if position is still valid
    if (Date.now() - saved.timestamp > this.SCROLL_MEMORY_DURATION) {
      delete this.chatScrollPositions[chatId];
      return null;
    }

    return saved.position;
  }

  // Clear scroll position for a page
  clearPageScroll(pageKey: string): void {
    this.pageScrollPositions.delete(pageKey);
  }

  // Clear scroll position for a chat
  clearChatScroll(chatId: string): void {
    delete this.chatScrollPositions[chatId];
    try {
      localStorage.setItem('chatScrollPositions', JSON.stringify(this.chatScrollPositions));
    } catch (e) {
      console.warn('Failed to persist chat scroll positions:', e);
    }
  }

  // Clear all scroll positions
  clearAll(): void {
    this.pageScrollPositions.clear();
    this.chatScrollPositions = {};
    try {
      localStorage.removeItem('chatScrollPositions');
    } catch (e) {
      console.warn('Failed to clear chat scroll positions:', e);
    }
  }
}

// Export singleton instance
export const scrollManager = new ScrollManager();
