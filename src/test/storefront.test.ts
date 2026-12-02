import { describe, expect, it } from "vitest";

import {
  addToCart,
  calculateSubtotal,
  getCartItemCount,
  getFilteredProducts,
  isValidEmail,
  products,
  qualifiesForFreeShipping,
  setCartQuantity,
} from "@/lib/storefront";

describe("Puff & Pals storefront rules", () => {
  it("keeps the eight product prices from the shop brief", () => {
    expect(products.map(({ name, price }) => [name, price])).toEqual([
      ["Cloudy the Bunny", 599],
      ["Mochi the Bear", 699],
      ["Strawberry Milk Kitty", 549],
      ["Sleepy Panda", 799],
      ["Daisy the Duck", 499],
      ["Little Moon Rabbit", 649],
      ["Peachy Hamster", 399],
      ["Starry Night Teddy", 899],
    ]);
  });

  it("calculates cart quantity, removal, item count, and subtotal", () => {
    const cart = addToCart(addToCart({}, "cloudy-bunny"), "mochi-bear", 2);

    expect(getCartItemCount(cart)).toBe(3);
    expect(calculateSubtotal(cart)).toBe(1997);
    expect(setCartQuantity(cart, "mochi-bear", 0)).toEqual({ "cloudy-bunny": 1 });
  });

  it("offers free shipping only for orders over ₱1,500", () => {
    expect(qualifiesForFreeShipping(1500)).toBe(false);
    expect(qualifiesForFreeShipping(1501)).toBe(true);
  });

  it("filters plushies by category and search text", () => {
    expect(getFilteredProducts("bunny").map(({ name }) => name)).toEqual([
      "Cloudy the Bunny",
      "Little Moon Rabbit",
    ]);
    expect(getFilteredProducts(null, "mint scarf").map(({ name }) => name)).toEqual(["Sleepy Panda"]);
  });

  it("accepts a well-formed email and rejects an incomplete address", () => {
    expect(isValidEmail("  pal@example.com  ")).toBe(true);
    expect(isValidEmail("pal@invalid")).toBe(false);
  });
});