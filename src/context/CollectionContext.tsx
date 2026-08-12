import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import type { ReactNode } from "react";

import type {
  CollectionItem,
  CollectionType,
  Product,
} from "../types";

interface CollectionContextType {
  items: CollectionItem[];

  addToCollection: (
    product: Product,
    collection: CollectionType
  ) => boolean;

  removeFromCollection: (id: number) => void;

  moveItem: (
    id: number,
    collection: CollectionType
  ) => void;

  isInCollection: (
    id: number,
    collection: CollectionType
  ) => boolean;
}

const CollectionContext =
  createContext<CollectionContextType | undefined>(
    undefined
  );

export function CollectionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [items, setItems] = useState<CollectionItem[]>(() => {
    try {
      const saved = localStorage.getItem("collector-items");

      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "collector-items",
      JSON.stringify(items)
    );
  }, [items]);

  const addToCollection = (
    product: Product,
    collection: CollectionType
  ) => {
    const exists = items.some(
      (item) =>
        item.id === product.id &&
        item.collection === collection
    );

    if (exists) {
      return false;
    }

    const newItem: CollectionItem = {
      ...product,
      collection,
      dateAdded: new Date().toISOString(),
    };

    setItems((current) => [
      ...current,
      newItem,
    ]);

    return true;
  };

  const removeFromCollection = (id: number) => {
    setItems((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const moveItem = (
    id: number,
    collection: CollectionType
  ) => {
    setItems((current) => {
      const duplicate = current.some(
        (item) =>
          item.id === id &&
          item.collection === collection
      );

      if (duplicate) {
        return current;
      }

      return current.map((item) =>
        item.id === id
          ? {
              ...item,
              collection,
            }
          : item
      );
    });
  };

  const isInCollection = (
    id: number,
    collection: CollectionType
  ) => {
    return items.some(
      (item) =>
        item.id === id &&
        item.collection === collection
    );
  };

  return (
    <CollectionContext.Provider
      value={{
        items,
        addToCollection,
        removeFromCollection,
        moveItem,
        isInCollection,
      }}
    >
      {children}
    </CollectionContext.Provider>
  );
}

export function useCollection() {
  const context = useContext(CollectionContext);

  if (!context) {
    throw new Error(
      "useCollection must be used inside CollectionProvider"
    );
  }

  return context;
}