"use client";

import { useSyncExternalStore } from "react";

export type CartItem = {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  description: string;
  icon: string;
  color: string;
  quantity: number;
};

export type CartProduct = Omit<CartItem, "quantity">;

const storageKey = "the-everyday-edit-cart";
const emptyCart = "[]";
const subscribers = new Set<() => void>();

export const SHIPPING_COST = 12;

function isFiniteNonNegativeNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    isFiniteNonNegativeNumber(item.id) &&
    Number.isInteger(item.id) &&
    typeof item.name === "string" &&
    typeof item.category === "string" &&
    isFiniteNonNegativeNumber(item.price) &&
    isFiniteNonNegativeNumber(item.rating) &&
    typeof item.description === "string" &&
    typeof item.icon === "string" &&
    typeof item.color === "string" &&
    isFiniteNonNegativeNumber(item.quantity) &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(storageKey) ?? emptyCart;
  } catch (error) {
    console.error("Unable to read the shopping cart from local storage.", error);
    return emptyCart;
  }
}

function getServerSnapshot() {
  return emptyCart;
}

function subscribe(onStoreChange: () => void) {
  subscribers.add(onStoreChange);
  window.addEventListener("storage", onStoreChange);

  return () => {
    subscribers.delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function parseCart(snapshot: string): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(snapshot);
    if (!Array.isArray(parsed) || parsed.some((item) => !isCartItem(item))) {
      throw new TypeError("The saved shopping cart has an invalid format.");
    }

    return parsed;
  } catch (error) {
    console.error("Unable to parse the saved shopping cart.", error);
    return [];
  }
}

export function useCartItems() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return parseCart(snapshot);
}

export function updateCartItems(
  update: (items: CartItem[]) => CartItem[],
) {
  const nextItems = update(parseCart(getSnapshot()));
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(nextItems));
  } catch (error) {
    console.error("Unable to save the shopping cart.", error);
    return;
  }
  subscribers.forEach((onStoreChange) => onStoreChange());
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function getCartTotals(items: CartItem[]) {
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return {
    subtotal,
    shipping: subtotal > 0 ? SHIPPING_COST : 0,
    total: subtotal + (subtotal > 0 ? SHIPPING_COST : 0),
  };
}

export function addCartItem(items: CartItem[], product: CartProduct): CartItem[] {
  const existing = items.find((item) => item.id === product.id);

  if (!existing) {
    return [...items, { ...product, quantity: 1 }];
  }

  return items.map((item) =>
    item.id === product.id
      ? { ...item, quantity: item.quantity + 1 }
      : item,
  );
}

export function setCartItemQuantity(
  items: CartItem[],
  itemId: number,
  quantity: number,
): CartItem[] {
  if (!Number.isInteger(quantity) || quantity < 1) {
    return items;
  }

  return items.map((item) =>
    item.id === itemId ? { ...item, quantity } : item,
  );
}

export function removeCartItem(items: CartItem[], itemId: number): CartItem[] {
  return items.filter((item) => item.id !== itemId);
}
