export type PlushCategory = "teddy" | "bunny" | "animal" | "mini";

export type PlushProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  categories: PlushCategory[];
  badge?: string;
  isNew?: boolean;
};

export type PlushCategoryOption = {
  id: PlushCategory;
  title: string;
  emoji: string;
  image: string;
  accentClass: string;
};

export type CartQuantities = Record<string, number>;

export const products: PlushProduct[] = [
  {
    id: "cloudy-bunny",
    name: "Cloudy the Bunny",
    price: 599,
    image: "/images/cloudy-bunny.webp",
    description: "A cloud-soft little bunny with rosy ears and the gentlest cuddle.",
    categories: ["bunny"],
    badge: "Best Seller",
  },
  {
    id: "mochi-bear",
    name: "Mochi the Bear",
    price: 699,
    image: "/images/mochi-bear.webp",
    description: "A warm, squishy bear who is always ready for one more hug.",
    categories: ["teddy"],
    badge: "Cuddle Club fave",
  },
  {
    id: "strawberry-milk-kitty",
    name: "Strawberry Milk Kitty",
    price: 549,
    image: "/images/strawberry-milk-kitty.webp",
    description: "A sweet pink kitten with a tiny strawberry and a lot of charm.",
    categories: ["animal"],
    badge: "Sweet pick",
  },
  {
    id: "sleepy-panda",
    name: "Sleepy Panda",
    price: 799,
    image: "/images/sleepy-panda.webp",
    description: "A sleepy panda pal in a mint scarf, made for slow cozy days.",
    categories: ["animal"],
    badge: "Almost Gone",
  },
  {
    id: "daisy-duck",
    name: "Daisy the Duck",
    price: 499,
    image: "/images/daisy-duck.webp",
    description: "A sunny little duck carrying a daisy wherever she waddles.",
    categories: ["animal", "mini"],
    badge: "New",
    isNew: true,
  },
  {
    id: "little-moon-rabbit",
    name: "Little Moon Rabbit",
    price: 649,
    image: "/images/little-moon-rabbit.webp",
    description: "A dreamy lavender bunny with long ears and bedtime-soft fur.",
    categories: ["bunny", "mini"],
    badge: "New",
    isNew: true,
  },
  {
    id: "peachy-hamster",
    name: "Peachy Hamster",
    price: 399,
    image: "/images/peachy-hamster.webp",
    description: "A pocket-sized peach puff with tiny paws and a big smile.",
    categories: ["animal", "mini"],
    badge: "New",
    isNew: true,
  },
  {
    id: "starry-night-teddy",
    name: "Starry Night Teddy",
    price: 899,
    image: "/images/starry-night-teddy.webp",
    description: "A midnight-blue teddy stitched with little golden stars.",
    categories: ["teddy"],
    badge: "New",
    isNew: true,
  },
];

export const categories: PlushCategoryOption[] = [
  {
    id: "teddy",
    title: "Teddy Bears",
    emoji: "🧸",
    image: "/images/mochi-bear.webp",
    accentClass: "bg-soft-rose",
  },
  {
    id: "bunny",
    title: "Bunny Plushies",
    emoji: "🐰",
    image: "/images/cloudy-bunny.webp",
    accentClass: "bg-soft-lavender",
  },
  {
    id: "animal",
    title: "Animal Friends",
    emoji: "🐻",
    image: "/images/daisy-duck.webp",
    accentClass: "bg-soft-mint",
  },
  {
    id: "mini",
    title: "Mini Plushies",
    emoji: "🌷",
    image: "/images/peachy-hamster.webp",
    accentClass: "bg-soft-blue",
  },
];

export function formatPrice(price: number): string {
  return `₱${price.toLocaleString("en-PH")}`;
}

export function getFilteredProducts(
  category: PlushCategory | null = null,
  query = "",
  catalog: readonly PlushProduct[] = products,
): PlushProduct[] {
  const searchTerm = query.trim().toLocaleLowerCase();

  return catalog.filter((product) => {
    const matchesCategory = category === null || product.categories.includes(category);
    const matchesQuery =
      searchTerm.length === 0 ||
      product.name.toLocaleLowerCase().includes(searchTerm) ||
      product.description.toLocaleLowerCase().includes(searchTerm);

    return matchesCategory && matchesQuery;
  });
}

export function addToCart(
  cart: CartQuantities,
  productId: string,
  quantity = 1,
): CartQuantities {
  if (quantity <= 0) return cart;

  return {
    ...cart,
    [productId]: (cart[productId] ?? 0) + quantity,
  };
}

export function setCartQuantity(
  cart: CartQuantities,
  productId: string,
  quantity: number,
): CartQuantities {
  const updatedCart = { ...cart };

  if (quantity <= 0) {
    delete updatedCart[productId];
  } else {
    updatedCart[productId] = quantity;
  }

  return updatedCart;
}

export function getCartItemCount(cart: CartQuantities): number {
  return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
}

export function calculateSubtotal(
  cart: CartQuantities,
  catalog: readonly PlushProduct[] = products,
): number {
  return Object.entries(cart).reduce((total, [productId, quantity]) => {
    const product = catalog.find((item) => item.id === productId);
    return total + (product?.price ?? 0) * quantity;
  }, 0);
}

export function qualifiesForFreeShipping(subtotal: number): boolean {
  return subtotal > 1500;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}