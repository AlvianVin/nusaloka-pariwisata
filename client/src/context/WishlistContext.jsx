import { createContext, useContext, useEffect, useState } from 'react';

const WishlistContext = createContext(null);
const STORAGE_KEY = 'nusaloka_trip_planner_v1';

export function WishlistProvider({ children }) {
  const [savedItems, setSavedItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedItems]);

  const isSaved = (slug) => savedItems.some((item) => item.slug === slug);

  const toggleSave = (destination) => {
    setSavedItems((prev) => {
      if (prev.some((item) => item.slug === destination.slug)) {
        return prev.filter((item) => item.slug !== destination.slug);
      }
      return [
        ...prev,
        {
          id: destination.id,
          slug: destination.slug,
          name: destination.name,
          province: destination.province,
          category: destination.category,
          price_estimate: destination.price_estimate,
          duration_suggestion: destination.duration_suggestion,
          image_url: destination.image_url,
          daysPlanned: 3,
          notes: '',
        },
      ];
    });
  };

  const updateItemNotes = (slug, notes) => {
    setSavedItems((prev) =>
      prev.map((item) => (item.slug === slug ? { ...item, notes } : item))
    );
  };

  const removeItem = (slug) => {
    setSavedItems((prev) => prev.filter((item) => item.slug !== slug));
  };

  return (
    <WishlistContext.Provider
      value={{ savedItems, isSaved, toggleSave, updateItemNotes, removeItem }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside WishlistProvider');
  return ctx;
}
