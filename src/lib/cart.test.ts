import {
  addCartItem,
  getCartItemCount,
  getCartTotals,
  removeCartItem,
  setCartItemQuantity,
  type CartItem,
  type CartProduct,
} from "@/lib/cart";

const product: CartProduct = {
  id: 101,
  name: "Lamp",
  category: "Lighting",
  price: 89,
  rating: 4.9,
  description: "A desk lamp.",
  icon: "bulb",
  color: "amber",
};

const item: CartItem = { ...product, quantity: 2 };

describe("cart utilities", () => {
  it("adds a new item and increments an existing item", () => {
    expect(addCartItem([], product)).toEqual([{ ...product, quantity: 1 }]);
    expect(addCartItem([item], product)).toEqual([{ ...item, quantity: 3 }]);
  });

  it("validates quantity updates and removes items", () => {
    expect(setCartItemQuantity([item], item.id, 0)).toEqual([item]);
    expect(setCartItemQuantity([item], item.id, 4)).toEqual([
      { ...item, quantity: 4 },
    ]);
    expect(removeCartItem([item], item.id)).toEqual([]);
  });

  it("calculates item count and totals", () => {
    expect(getCartItemCount([item])).toBe(2);
    expect(getCartTotals([item])).toEqual({
      subtotal: 178,
      shipping: 12,
      total: 190,
    });
  });
});
