import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Facebook,
  Flower2,
  Heart,
  Instagram,
  Menu,
  Minus,
  Music2,
  PawPrint,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Truck,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  addToCart,
  calculateSubtotal,
  categories,
  formatPrice,
  getCartItemCount,
  getFilteredProducts,
  isValidEmail,
  products,
  qualifiesForFreeShipping,
  setCartQuantity,
  type CartQuantities,
  type PlushCategory,
  type PlushProduct,
} from "@/lib/storefront";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Shop All", href: "#featured" },
  { label: "Best Sellers", href: "#featured" },
  { label: "New Arrivals", href: "#new-arrivals" },
  { label: "About Us", href: "#story" },
];

function scrollToSection(sectionId: string) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
      <p className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-rose-ink">
        <Sparkles aria-hidden="true" className="size-4" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold leading-tight text-warm-ink sm:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 text-base leading-7 text-muted-ink">{subtitle}</p> : null}
    </div>
  );
}

function ProductCard({
  product,
  wished,
  onSelect,
  onAdd,
  onWishlist,
}: {
  product: PlushProduct;
  wished: boolean;
  onSelect: (product: PlushProduct) => void;
  onAdd: (product: PlushProduct) => void;
  onWishlist: (product: PlushProduct) => void;
}) {
  return (
    <article className="group overflow-hidden rounded-lg border border-border bg-card shadow-plush transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-square overflow-hidden bg-soft-cream">
        <Button
          aria-label={`View ${product.name} details`}
          className="absolute inset-0 h-full w-full rounded-none p-0 hover:bg-transparent"
          onClick={() => onSelect(product)}
          type="button"
          variant="ghost"
        >
          <img
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            src={product.image}
          />
        </Button>
        {product.badge ? (
          <span
            className={`pointer-events-none absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${product.isNew ? "bg-soft-mint text-accent-foreground" : "bg-card/95 text-warm-ink"}`}
          >
            {product.badge}
          </span>
        ) : null}
        <Button
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wished}
          className="absolute right-3 top-3 size-10 rounded-full bg-card/95 text-warm-ink shadow-plush hover:bg-soft-rose hover:text-rose-ink"
          onClick={() => onWishlist(product)}
          size="icon"
          title={wished ? "Remove from wishlist" : "Add to wishlist"}
          type="button"
          variant="ghost"
        >
          <Heart aria-hidden="true" className={`size-5 ${wished ? "fill-primary text-rose-ink" : ""}`} />
        </Button>
      </div>
      <div className="p-4 sm:p-5">
        <Button
          className="h-auto whitespace-normal p-0 text-left text-base font-extrabold text-warm-ink hover:bg-transparent hover:text-rose-ink"
          onClick={() => onSelect(product)}
          type="button"
          variant="ghost"
        >
          {product.name}
        </Button>
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="font-extrabold text-rose-ink">{formatPrice(product.price)}</span>
          <Button
            aria-label={`Add ${product.name} to cart`}
            className="h-9 rounded-full px-4 text-xs font-bold"
            onClick={() => onAdd(product)}
            type="button"
          >
            <ShoppingBag aria-hidden="true" className="size-4" />
            Add to bag
          </Button>
        </div>
      </div>
    </article>
  );
}

function QuantityControl({
  quantity,
  onDecrease,
  onIncrease,
  label,
}: {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  label: string;
}) {
  return (
    <div aria-label={`${label} quantity`} className="flex items-center gap-2">
      <Button
        aria-label={`Decrease ${label} quantity`}
        className="size-8 rounded-full"
        disabled={quantity <= 1}
        onClick={onDecrease}
        size="icon"
        type="button"
        variant="outline"
      >
        <Minus aria-hidden="true" />
      </Button>
      <span aria-live="polite" className="min-w-6 text-center text-sm font-bold text-warm-ink">
        {quantity}
      </span>
      <Button
        aria-label={`Increase ${label} quantity`}
        className="size-8 rounded-full"
        onClick={onIncrease}
        size="icon"
        type="button"
        variant="outline"
      >
        <Plus aria-hidden="true" />
      </Button>
    </div>
  );
}

export function Storefront() {
  const [cart, setCart] = useState<CartQuantities>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<PlushCategory | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<PlushProduct | null>(null);
  const [detailQuantity, setDetailQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const featuredProducts = useMemo(() => {
    if (activeCategory) return getFilteredProducts(activeCategory);
    return products.filter((product) => !product.isNew);
  }, [activeCategory]);
  const newProducts = useMemo(
    () => products.filter((product) => product.isNew && (!activeCategory || product.categories.includes(activeCategory))),
    [activeCategory],
  );
  const searchResults = useMemo(
    () => (searchQuery.trim() ? getFilteredProducts(null, searchQuery) : []),
    [searchQuery],
  );
  const cartLines = useMemo(
    () =>
      Object.entries(cart).flatMap(([productId, quantity]) => {
        const product = products.find((item) => item.id === productId);
        return product ? [{ product, quantity }] : [];
      }),
    [cart],
  );

  const cartItemCount = getCartItemCount(cart);
  const subtotal = calculateSubtotal(cart);
  const freeShippingReached = qualifiesForFreeShipping(subtotal);
  const favorites = products.filter((product) => wishlist.includes(product.id));
  const activeCategoryTitle = categories.find((category) => category.id === activeCategory)?.title;

  function addProduct(product: PlushProduct, quantity = 1) {
    setCart((currentCart) => addToCart(currentCart, product.id, quantity));
    toast.success(`${product.name} is in your cuddle cart!`, {
      description: "A little more happiness, coming right up.",
    });
  }

  function toggleWishlist(product: PlushProduct) {
    setWishlist((currentWishlist) =>
      currentWishlist.includes(product.id)
        ? currentWishlist.filter((productId) => productId !== product.id)
        : [...currentWishlist, product.id],
    );
  }

  function openProduct(product: PlushProduct) {
    setDetailQuantity(1);
    setSelectedProduct(product);
  }

  function handleNavigation(href: string) {
    if (href === "#featured") setActiveCategory(null);
    setMobileMenuOpen(false);
  }

  function chooseCategory(category: PlushCategory) {
    setActiveCategory((currentCategory) => (currentCategory === category ? null : category));
    scrollToSection("featured");
  }

  function handleNewsletterSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNewsletterSuccess(false);

    if (!isValidEmail(newsletterEmail)) {
      setNewsletterMessage("Oops, that email needs a little fluffing up. Try again? ♡");
      return;
    }

    setNewsletterMessage("You’re in! Your 10% cuddle-club treat is on its way. ♡");
    setNewsletterSuccess(true);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-soft-rose px-4 py-2 text-center text-xs font-bold text-warm-ink sm:text-sm">
        <span aria-hidden="true">♡ </span>Free shipping on orders over ₱1,500<span aria-hidden="true"> ♡</span>
      </div>

      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-7">
          <a aria-label="Puff & Pals home" className="flex shrink-0 items-center gap-2.5" href="#home">
            <span className="grid size-10 place-items-center rounded-full bg-soft-rose text-rose-ink">
              <PawPrint aria-hidden="true" className="size-5" />
            </span>
            <span className="text-lg font-extrabold leading-none text-warm-ink sm:text-xl">Puff & Pals</span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            {navigation.map((item) => (
              <a
                className="whitespace-nowrap text-sm font-bold text-muted-ink transition-colors hover:text-rose-ink"
                href={item.href}
                key={item.label}
                onClick={() => handleNavigation(item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Button
              aria-label="Search plushies"
              className="size-10 rounded-full text-warm-ink"
              onClick={() => setSearchOpen(true)}
              size="icon"
              title="Search plushies"
              type="button"
              variant="ghost"
            >
              <Search aria-hidden="true" className="size-5" />
            </Button>
            <Button
              aria-label={`Wishlist${wishlist.length ? `, ${wishlist.length} items` : ""}`}
              className="relative size-10 rounded-full text-warm-ink"
              onClick={() => setWishlistOpen(true)}
              size="icon"
              title="Open wishlist"
              type="button"
              variant="ghost"
            >
              <Heart aria-hidden="true" className={`size-5 ${wishlist.length ? "fill-primary text-rose-ink" : ""}`} />
              {wishlist.length > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {wishlist.length}
                </span>
              ) : null}
            </Button>
            <Button
              aria-label={`Shopping bag${cartItemCount ? `, ${cartItemCount} items` : ""}`}
              className="relative size-10 rounded-full text-warm-ink"
              onClick={() => setCartOpen(true)}
              size="icon"
              title="Open shopping bag"
              type="button"
              variant="ghost"
            >
              <ShoppingBag aria-hidden="true" className="size-5" />
              {cartItemCount > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {cartItemCount}
                </span>
              ) : null}
            </Button>
            <Button
              aria-label="Open menu"
              className="size-10 rounded-full text-warm-ink lg:hidden"
              onClick={() => setMobileMenuOpen(true)}
              size="icon"
              title="Open menu"
              type="button"
              variant="ghost"
            >
              <Menu aria-hidden="true" className="size-5" />
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section relative isolate min-h-[730px] overflow-hidden bg-soft-cream md:min-h-[650px]" id="home">
          <img
            alt="A bunny, teddy bear, and pink kitten plush sitting together"
            className="hero-photo absolute inset-0 h-full w-full"
            fetchPriority="high"
            src="/images/hero-plushies.webp"
          />
          <div aria-hidden="true" className="hero-wash absolute inset-0" />
          <Sparkles aria-hidden="true" className="float-gently absolute right-[12%] top-[15%] z-10 size-7 text-rose-ink/70" />
          <Heart aria-hidden="true" className="float-gently absolute right-[42%] top-[23%] z-10 size-5 fill-primary text-rose-ink/70" />
          <Flower2 aria-hidden="true" className="float-gently absolute bottom-[17%] right-[8%] z-10 size-8 text-rose-ink/70" />
          <div className="relative z-10 mx-auto grid min-h-[730px] max-w-7xl grid-cols-1 items-start px-5 pb-[330px] pt-16 sm:px-8 sm:pb-[360px] md:min-h-[650px] md:grid-cols-[0.86fr_1.14fr] md:items-center md:pb-16 md:pt-16">
            <div className="max-w-[570px]">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/80 px-4 py-2 text-xs font-extrabold uppercase text-rose-ink shadow-plush sm:text-sm">
                <Heart aria-hidden="true" className="size-4 fill-primary" />
                The coziest corner of the internet
              </p>
              <h1 className="text-4xl font-black leading-[1.08] text-warm-ink sm:text-5xl md:text-6xl">
                Your Little World <span className="text-rose-ink">of Cuddles ♡</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-muted-ink sm:text-lg sm:leading-8">
                Meet your new cuddle buddies! Discover the softest, sweetest plushies made to bring a little happiness to your everyday.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  className="h-12 rounded-full px-6 text-sm font-extrabold shadow-plush sm:px-7"
                  onClick={() => {
                    setActiveCategory(null);
                    scrollToSection("featured");
                  }}
                  type="button"
                >
                  Shop Plushies <ArrowRight aria-hidden="true" className="size-4" />
                </Button>
                <Button
                  className="h-12 rounded-full border-border bg-background/90 px-6 text-sm font-extrabold text-warm-ink sm:px-7"
                  onClick={() => scrollToSection("categories")}
                  type="button"
                  variant="outline"
                >
                  Meet Our Pals
                </Button>
              </div>
              <p className="mt-7 flex items-center gap-2 text-sm font-bold text-muted-ink">
                <span className="flex -space-x-2" aria-hidden="true">
                  <span className="grid size-7 place-items-center rounded-full border-2 border-background bg-soft-rose">♡</span>
                  <span className="grid size-7 place-items-center rounded-full border-2 border-background bg-soft-lavender">✿</span>
                  <span className="grid size-7 place-items-center rounded-full border-2 border-background bg-soft-mint">✦</span>
                </span>
                Made for hugs, kept for always
              </p>
            </div>
            <div aria-hidden="true" className="hidden md:block" />
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-20" id="categories">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="A little pal for every kind of day"
              subtitle="Pick the kind of cuddle buddy your heart is looking for."
              title="Find Your Cuddle Buddy"
            />
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {categories.map((category) => (
                <Button
                  aria-pressed={activeCategory === category.id}
                  className={`group h-auto flex-col overflow-hidden rounded-lg border border-border p-0 text-left shadow-plush transition-transform hover:-translate-y-1 hover:bg-transparent ${category.accentClass} ${activeCategory === category.id ? "ring-2 ring-primary ring-offset-2" : ""}`}
                  key={category.id}
                  onClick={() => chooseCategory(category.id)}
                  type="button"
                  variant="ghost"
                >
                  <span className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      src={category.image}
                    />
                  </span>
                  <span className="flex w-full items-center justify-between gap-2 px-3 py-3.5 text-sm font-extrabold text-warm-ink sm:px-4 sm:text-base">
                    <span className="min-w-0">{category.title}</span>
                    <span aria-hidden="true" className="shrink-0 text-lg">{category.emoji}</span>
                  </span>
                </Button>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-card px-5 py-16 sm:px-8 sm:py-20" id="featured">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col items-center justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
              <div className="text-center sm:text-left">
                <p className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-rose-ink">
                  <Heart aria-hidden="true" className="size-4 fill-primary" />
                  {activeCategoryTitle ? `A little look at ${activeCategoryTitle.toLowerCase()}` : "Top picks from the cuddle club"}
                </p>
                <h2 className="text-3xl font-extrabold leading-tight text-warm-ink sm:text-4xl">
                  {activeCategoryTitle ? `${activeCategoryTitle}, just for you` : "Our Most Huggable Pals"}
                </h2>
                <p className="mt-3 text-base leading-7 text-muted-ink">These little cuties are everyone’s favorites!</p>
              </div>
              {activeCategory ? (
                <Button
                  className="rounded-full"
                  onClick={() => setActiveCategory(null)}
                  type="button"
                  variant="outline"
                >
                  Show all pals <X aria-hidden="true" className="size-4" />
                </Button>
              ) : null}
            </div>
            {featuredProducts.length ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    onAdd={addProduct}
                    onSelect={openProduct}
                    onWishlist={toggleWishlist}
                    product={product}
                    wished={wishlist.includes(product.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-border px-6 py-12 text-center text-muted-ink">
                No little pals found just yet. Try another category ♡
              </div>
            )}
          </div>
        </section>

        <section className="px-5 py-10 sm:px-8 sm:py-14">
          <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-lg bg-gradient-to-r from-soft-lavender via-soft-rose to-soft-blue shadow-plush md:min-h-[330px] md:grid-cols-[1.1fr_0.9fr]">
            <div className="relative z-10 flex flex-col items-start justify-center px-6 py-10 sm:px-10 md:px-14 md:py-14">
              <p className="mb-3 text-sm font-extrabold text-rose-ink">A note from the cuddle club</p>
              <h2 className="max-w-lg text-3xl font-black leading-tight text-warm-ink sm:text-4xl">A Little Cuddle Goes a Long Way</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted-ink">
                Whether it’s a gift for someone special or a little treat for yourself, our plushies are here to make every day softer.
              </p>
              <Button
                className="mt-6 h-12 rounded-full px-6 font-extrabold"
                onClick={() => {
                  setActiveCategory(null);
                  scrollToSection("featured");
                }}
                type="button"
              >
                Find Your Perfect Plushie <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
            </div>
            <div className="relative hidden min-h-[270px] md:block">
              <img
                alt="Three soft plush friends ready for a cuddle"
                className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
                loading="lazy"
                src="/images/hero-plushies.webp"
              />
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-20" id="new-arrivals">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Just joined the cuddle club"
              subtitle="Fresh new faces, already dreaming of their forever homes."
              title="Freshly Hugged & Ready for You"
            />
            {newProducts.length ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                {newProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    onAdd={addProduct}
                    onSelect={openProduct}
                    onWishlist={toggleWishlist}
                    product={product}
                    wished={wishlist.includes(product.id)}
                  />
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-muted-ink">No new pals in this category just yet ♡</p>
            )}
            <div className="mt-8 text-center">
              <Button
                className="h-11 rounded-full px-6 font-extrabold"
                onClick={() => {
                  setActiveCategory(null);
                  scrollToSection("new-arrivals");
                }}
                type="button"
                variant="outline"
              >
                View All New Arrivals <ChevronRight aria-hidden="true" className="size-4" />
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-soft-mint/50 px-5 py-16 sm:px-8 sm:py-20" id="story">
          <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="overflow-hidden rounded-lg shadow-plush">
                <img
                  alt="Puff & Pals plush friends gathered together"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                  src="/images/hero-plushies.webp"
                />
              </div>
              <span className="absolute -bottom-4 -right-3 grid size-16 place-items-center rounded-full bg-soft-rose text-rose-ink shadow-plush sm:-right-5 sm:size-20">
                <Heart aria-hidden="true" className="size-8 fill-primary" />
              </span>
            </div>
            <div className="pt-3 md:pt-0">
              <p className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-rose-ink">
                <Flower2 aria-hidden="true" className="size-4" />
                A little about us
              </p>
              <h2 className="max-w-xl text-3xl font-extrabold leading-tight text-warm-ink sm:text-4xl">
                Made for Little Moments of Happiness
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-muted-ink">
                At Puff & Pals, we believe everyone deserves a little extra comfort. Our adorable plushies are designed to bring smiles, warm hugs, and happy memories. Whether you’re collecting your favorite characters or searching for the perfect gift, there’s always a little pal waiting for you.
              </p>
              <Button
                className="mt-7 h-12 rounded-full px-6 font-extrabold"
                onClick={() => scrollToSection("reviews")}
                type="button"
                variant="outline"
              >
                More About Us <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-20" id="reviews">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="A few very happy hugs"
              subtitle="Sweet little notes from our Cuddle Club."
              title="Love Notes from Our Cuddle Club"
            />
            <div className="grid gap-4 md:grid-cols-3 md:gap-5">
              {[
                { name: "Mika L.", text: "Cloudy is SO soft! I literally bring her everywhere. ♡", color: "bg-soft-rose" },
                { name: "Ari M.", text: "My order arrived beautifully packaged. It felt like receiving a little gift!", color: "bg-soft-lavender" },
                { name: "Sam R.", text: "The cutest plushie shop ever. I already want to buy another one!", color: "bg-soft-mint" },
              ].map((review) => (
                <article className={`relative rounded-lg border border-border/70 p-6 shadow-plush sm:p-7 ${review.color}`} key={review.name}>
                  <Heart aria-hidden="true" className="absolute right-5 top-5 size-5 fill-primary text-rose-ink/70" />
                  <div aria-label="5 out of 5 stars" className="mb-4 flex gap-1">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star aria-hidden="true" className="size-4 fill-primary text-rose-ink" key={index} />
                    ))}
                  </div>
                  <p className="min-h-[76px] pr-5 text-base font-semibold leading-7 text-warm-ink">“{review.text}”</p>
                  <p className="mt-5 text-sm font-extrabold text-rose-ink">{review.name}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-soft-rose px-5 py-14 sm:px-8 sm:py-16" id="newsletter">
          <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-[1fr_auto] md:gap-14">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex items-center gap-2 text-sm font-extrabold text-rose-ink">
                <Heart aria-hidden="true" className="size-4 fill-primary" />
                A little note from us to you
              </p>
              <h2 className="text-3xl font-black leading-tight text-warm-ink sm:text-4xl">Join Our Cuddle Club ♡</h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-muted-ink">
                Get 10% off your first order and receive cute updates, new arrivals, and little surprises!
              </p>
              <form className="mt-6 flex w-full max-w-xl flex-col gap-3 sm:flex-row" onSubmit={handleNewsletterSubmit}>
                <Input
                  aria-label="Email address"
                  autoComplete="email"
                  className="h-12 rounded-full border-border bg-background px-5"
                  onChange={(event) => {
                    setNewsletterEmail(event.target.value);
                    setNewsletterMessage("");
                    setNewsletterSuccess(false);
                  }}
                  placeholder="Your email address"
                  type="email"
                  value={newsletterEmail}
                />
                <Button className="h-12 shrink-0 rounded-full px-7 font-extrabold" type="submit">
                  {newsletterSuccess ? <Check aria-hidden="true" className="size-4" /> : null}
                  {newsletterSuccess ? "You’re in!" : "Subscribe"}
                </Button>
              </form>
              {newsletterMessage ? (
                <p aria-live="polite" className={`mt-3 text-sm font-bold ${newsletterSuccess ? "text-rose-ink" : "text-destructive"}`} role="status">
                  {newsletterMessage}
                </p>
              ) : null}
            </div>
            <div className="hidden w-44 place-items-center md:grid lg:w-56">
              <img
                alt="A tiny peachy hamster plush"
                className="aspect-square w-full rounded-lg object-cover shadow-plush"
                loading="lazy"
                src="/images/peachy-hamster.webp"
              />
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card px-5 py-12 sm:px-8" id="faqs">
          <div className="mx-auto max-w-7xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-soft-lavender text-warm-ink">
                <Sparkles aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-rose-ink">Need a little help?</p>
                <h2 className="text-xl font-extrabold text-warm-ink">The little things people ask</h2>
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-3 md:gap-8">
              <div id="faq-shipping">
                <h3 className="font-extrabold text-warm-ink">When is shipping free?</h3>
                <p className="mt-2 text-sm leading-6 text-muted-ink">Orders over ₱1,500 qualify for free shipping.</p>
              </div>
              <div>
                <h3 className="font-extrabold text-warm-ink">Can I change my cuddle cart?</h3>
                <p className="mt-2 text-sm leading-6 text-muted-ink">Of course. Update quantities or remove a pal right in your shopping bag.</p>
              </div>
              <div>
                <h3 className="font-extrabold text-warm-ink">Is checkout ready?</h3>
                <p className="mt-2 text-sm leading-6 text-muted-ink">This shop is a preview, so checkout is a friendly demo and doesn’t take payment.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-soft-cream px-5 py-12 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <a aria-label="Puff & Pals home" className="inline-flex items-center gap-2.5" href="#home">
                <span className="grid size-10 place-items-center rounded-full bg-soft-rose text-rose-ink">
                  <PawPrint aria-hidden="true" className="size-5" />
                </span>
                <span className="text-xl font-extrabold text-warm-ink">Puff & Pals</span>
              </a>
              <p className="mt-3 text-sm font-semibold text-muted-ink">Little plushies, big happiness.</p>
              <div className="mt-5 flex items-center gap-2">
                <a aria-label="Instagram" className="grid size-10 place-items-center rounded-full border border-border bg-background text-warm-ink transition-colors hover:bg-soft-rose" href="https://www.instagram.com/" rel="noreferrer" target="_blank" title="Instagram">
                  <Instagram aria-hidden="true" className="size-4" />
                </a>
                <a aria-label="TikTok" className="grid size-10 place-items-center rounded-full border border-border bg-background text-warm-ink transition-colors hover:bg-soft-rose" href="https://www.tiktok.com/" rel="noreferrer" target="_blank" title="TikTok">
                  <Music2 aria-hidden="true" className="size-4" />
                </a>
                <a aria-label="Facebook" className="grid size-10 place-items-center rounded-full border border-border bg-background text-warm-ink transition-colors hover:bg-soft-rose" href="https://www.facebook.com/" rel="noreferrer" target="_blank" title="Facebook">
                  <Facebook aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
            <div>
              <h2 className="mb-4 text-sm font-extrabold text-warm-ink">Explore</h2>
              <ul className="space-y-3 text-sm font-semibold text-muted-ink">
                <li><a className="transition-colors hover:text-rose-ink" href="#featured">Shop</a></li>
                <li><a className="transition-colors hover:text-rose-ink" href="#story">About Us</a></li>
                <li><a className="transition-colors hover:text-rose-ink" href="#newsletter">Contact</a></li>
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-sm font-extrabold text-warm-ink">Here to help</h2>
              <ul className="space-y-3 text-sm font-semibold text-muted-ink">
                <li><a className="transition-colors hover:text-rose-ink" href="#faqs">FAQs</a></li>
                <li><a className="transition-colors hover:text-rose-ink" href="#faq-shipping">Shipping &amp; Returns</a></li>
                <li><a className="transition-colors hover:text-rose-ink" href="#newsletter">Join the Cuddle Club</a></li>
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-sm font-extrabold text-warm-ink">A little promise</h2>
              <p className="max-w-xs text-sm leading-6 text-muted-ink">Every pal is picked to make ordinary days feel a little softer.</p>
              <p className="mt-4 text-sm font-bold text-rose-ink">Made with love and a little bit of fluff ♡</p>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-2 border-t border-border pt-5 text-xs font-semibold text-muted-ink sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Puff &amp; Pals. All rights reserved.</p>
            <p>Made for little moments of happiness.</p>
          </div>
        </div>
      </footer>

      <Sheet onOpenChange={setMobileMenuOpen} open={mobileMenuOpen}>
        <SheetContent className="w-[min(84vw,340px)] border-r border-border bg-background p-6" side="left">
          <SheetHeader className="mb-7 text-left">
            <SheetTitle className="text-left text-xl font-extrabold text-warm-ink">Puff &amp; Pals</SheetTitle>
            <SheetDescription>Find a new little cuddle buddy.</SheetDescription>
          </SheetHeader>
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navigation.map((item) => (
              <a
                className="border-b border-border py-4 text-base font-bold text-warm-ink transition-colors hover:text-rose-ink"
                href={item.href}
                key={item.label}
                onClick={() => handleNavigation(item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-7 rounded-lg bg-soft-rose p-4 text-sm font-bold text-warm-ink">
            <Heart aria-hidden="true" className="mb-2 size-5 fill-primary text-rose-ink" />
            Free shipping on orders over ₱1,500 ♡
          </div>
        </SheetContent>
      </Sheet>

      <Dialog onOpenChange={setSearchOpen} open={searchOpen}>
        <DialogContent className="max-h-[85vh] max-w-xl overflow-hidden rounded-lg border-border bg-background p-0">
          <div className="p-5 sm:p-7">
            <DialogHeader>
              <DialogTitle className="text-2xl font-extrabold text-warm-ink">Find your little pal</DialogTitle>
              <DialogDescription>Search by name or by the kind of cuddle you need.</DialogDescription>
            </DialogHeader>
            <div className="relative mt-5">
              <Search aria-hidden="true" className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-ink" />
              <Input
                aria-label="Search plushies"
                autoFocus
                className="h-12 rounded-full border-border pl-11"
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Try bunny, bear, or something soft…"
                type="search"
                value={searchQuery}
              />
            </div>
            <div className="mt-5 max-h-[48vh] space-y-2 overflow-y-auto">
              {!searchQuery.trim() ? (
                <p className="py-8 text-center text-sm text-muted-ink">A little name is all we need to find your pal ♡</p>
              ) : searchResults.length ? (
                searchResults.map((product) => (
                  <Button
                    className="h-auto w-full justify-start gap-4 rounded-lg p-2 text-left hover:bg-soft-pink"
                    key={product.id}
                    onClick={() => {
                      setSearchOpen(false);
                      openProduct(product);
                    }}
                    type="button"
                    variant="ghost"
                  >
                    <img alt="" className="size-16 rounded-lg object-cover" src={product.image} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-extrabold text-warm-ink">{product.name}</span>
                      <span className="mt-1 block text-sm font-bold text-rose-ink">{formatPrice(product.price)}</span>
                    </span>
                    <ChevronRight aria-hidden="true" className="size-4 text-muted-ink" />
                  </Button>
                ))
              ) : (
                <div className="py-8 text-center">
                  <span aria-hidden="true" className="text-3xl">☁️</span>
                  <p className="mt-2 font-bold text-warm-ink">No cuddle buddies found just yet.</p>
                  <p className="mt-1 text-sm text-muted-ink">Try another name and we’ll look again ♡</p>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Sheet onOpenChange={setWishlistOpen} open={wishlistOpen}>
        <SheetContent className="flex h-full w-full flex-col border-l border-border bg-background p-0 sm:max-w-[440px]">
          <SheetHeader className="border-b border-border px-6 py-6 pr-14 text-left">
            <SheetTitle className="flex items-center gap-2 text-xl font-extrabold text-warm-ink">
              <Heart aria-hidden="true" className="size-5 fill-primary text-rose-ink" />
              Your Wishlist
            </SheetTitle>
            <SheetDescription>{favorites.length ? `${favorites.length} little pal${favorites.length === 1 ? "" : "s"} saved for later.` : "Keep your favorite cuddle buddies close."}</SheetDescription>
          </SheetHeader>
          {favorites.length ? (
            <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
              {favorites.map((product) => (
                <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-3" key={product.id}>
                  <Button
                    aria-label={`View ${product.name} details`}
                    className="size-[68px] shrink-0 overflow-hidden rounded-lg p-0"
                    onClick={() => {
                      setWishlistOpen(false);
                      openProduct(product);
                    }}
                    type="button"
                    variant="ghost"
                  >
                    <img alt="" className="h-full w-full object-cover" src={product.image} />
                  </Button>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-extrabold text-warm-ink">{product.name}</p>
                    <p className="mt-1 text-sm font-bold text-rose-ink">{formatPrice(product.price)}</p>
                    <Button className="mt-1 h-auto p-0 text-xs font-bold" onClick={() => addProduct(product)} type="button" variant="link">
                      Add to bag
                    </Button>
                  </div>
                  <Button
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="size-9 shrink-0 rounded-full text-muted-ink hover:text-destructive"
                    onClick={() => toggleWishlist(product)}
                    size="icon"
                    type="button"
                    variant="ghost"
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <span className="grid size-20 place-items-center rounded-full bg-soft-rose text-rose-ink">
                <Heart aria-hidden="true" className="size-9" />
              </span>
              <p className="mt-5 text-lg font-extrabold text-warm-ink">Your saved pals will be here.</p>
              <p className="mt-2 text-sm leading-6 text-muted-ink">Tap a little heart on any plushie to keep it close.</p>
              <Button className="mt-5 rounded-full" onClick={() => { setWishlistOpen(false); scrollToSection("featured"); }} type="button">
                Meet the pals <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <Sheet onOpenChange={setCartOpen} open={cartOpen}>
        <SheetContent className="flex h-full w-full flex-col border-l border-border bg-background p-0 sm:max-w-[440px]">
          <SheetHeader className="border-b border-border px-6 py-6 pr-14 text-left">
            <SheetTitle className="flex items-center gap-2 text-xl font-extrabold text-warm-ink">
              <ShoppingBag aria-hidden="true" className="size-5 text-rose-ink" />
              Your Cuddle Cart
            </SheetTitle>
            <SheetDescription>{cartItemCount ? `${cartItemCount} little cuddle${cartItemCount === 1 ? "" : "s"} in your bag.` : "Your next favorite hug is waiting."}</SheetDescription>
          </SheetHeader>
          {cartLines.length ? (
            <>
              <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
                {cartLines.map(({ product, quantity }) => (
                  <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-3" key={product.id}>
                    <Button
                      aria-label={`View ${product.name} details`}
                      className="size-[68px] shrink-0 overflow-hidden rounded-lg p-0"
                      onClick={() => {
                        setCartOpen(false);
                        openProduct(product);
                      }}
                      type="button"
                      variant="ghost"
                    >
                      <img alt="" className="h-full w-full object-cover" src={product.image} />
                    </Button>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-extrabold text-warm-ink">{product.name}</p>
                      <p className="mt-1 text-sm font-bold text-rose-ink">{formatPrice(product.price)}</p>
                      <div className="mt-2">
                        <QuantityControl
                          label={product.name}
                          onDecrease={() => setCart((currentCart) => setCartQuantity(currentCart, product.id, quantity - 1))}
                          onIncrease={() => setCart((currentCart) => setCartQuantity(currentCart, product.id, quantity + 1))}
                          quantity={quantity}
                        />
                      </div>
                    </div>
                    <Button
                      aria-label={`Remove ${product.name} from cart`}
                      className="size-9 shrink-0 rounded-full text-muted-ink hover:text-destructive"
                      onClick={() => setCart((currentCart) => setCartQuantity(currentCart, product.id, 0))}
                      size="icon"
                      type="button"
                      variant="ghost"
                    >
                      <Trash2 aria-hidden="true" className="size-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <div className="border-t border-border bg-card px-6 py-5">
                <div className="mb-4 flex items-center gap-3 rounded-lg bg-soft-mint/70 p-3 text-sm font-bold text-warm-ink">
                  <Truck aria-hidden="true" className="size-5 shrink-0 text-rose-ink" />
                  <p>{freeShippingReached ? "Yay! Your order gets free shipping ♡" : `You’re ${formatPrice(1501 - subtotal)} away from free shipping ♡`}</p>
                </div>
                <div className="flex items-center justify-between text-base font-extrabold text-warm-ink">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <p className="mt-1 text-xs text-muted-ink">Shipping and taxes are calculated at checkout.</p>
                <Button
                  className="mt-5 h-12 w-full rounded-full font-extrabold"
                  disabled={!cartLines.length}
                  onClick={() => toast("Checkout is just a demo for now ♡", { description: "No payment will be collected." })}
                  type="button"
                >
                  Continue to checkout <ArrowRight aria-hidden="true" className="size-4" />
                </Button>
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <span className="grid size-20 place-items-center rounded-full bg-soft-lavender text-warm-ink">
                <ShoppingBag aria-hidden="true" className="size-9" />
              </span>
              <p className="mt-5 text-lg font-extrabold text-warm-ink">Your cuddle cart is taking a nap.</p>
              <p className="mt-2 text-sm leading-6 text-muted-ink">Add a pal and we’ll keep them safe right here.</p>
              <Button className="mt-5 rounded-full" onClick={() => { setCartOpen(false); scrollToSection("featured"); }} type="button">
                Shop plushies <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <Dialog onOpenChange={(open) => { if (!open) setSelectedProduct(null); }} open={selectedProduct !== null}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-lg border-border bg-background p-0">
          {selectedProduct ? (
            <div className="grid md:grid-cols-2">
              <div className="overflow-hidden bg-soft-cream">
                <img alt={selectedProduct.name} className="aspect-square h-full w-full object-cover" src={selectedProduct.image} />
              </div>
              <div className="flex flex-col p-6 sm:p-8">
                <DialogHeader className="text-left">
                  <p className="mb-2 inline-flex items-center gap-2 text-sm font-bold text-rose-ink">
                    <Sparkles aria-hidden="true" className="size-4" />
                    Your new cuddle buddy
                  </p>
                  <DialogTitle className="pr-6 text-2xl font-extrabold text-warm-ink sm:text-3xl">{selectedProduct.name}</DialogTitle>
                  <DialogDescription className="pt-2 text-base leading-7">{selectedProduct.description}</DialogDescription>
                </DialogHeader>
                <p className="mt-5 text-2xl font-black text-rose-ink">{formatPrice(selectedProduct.price)}</p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <p className="text-sm font-bold text-warm-ink">Quantity</p>
                  <QuantityControl
                    label={selectedProduct.name}
                    onDecrease={() => setDetailQuantity((quantity) => Math.max(1, quantity - 1))}
                    onIncrease={() => setDetailQuantity((quantity) => quantity + 1)}
                    quantity={detailQuantity}
                  />
                </div>
                <Button
                  className="mt-7 h-12 w-full rounded-full font-extrabold"
                  onClick={() => {
                    addProduct(selectedProduct, detailQuantity);
                    setSelectedProduct(null);
                  }}
                  type="button"
                >
                  <ShoppingBag aria-hidden="true" className="size-4" /> Add to Cart
                </Button>
                <Button
                  className="mt-3 h-11 w-full rounded-full font-bold text-warm-ink"
                  onClick={() => toggleWishlist(selectedProduct)}
                  type="button"
                  variant="outline"
                >
                  <Heart aria-hidden="true" className={`size-4 ${wishlist.includes(selectedProduct.id) ? "fill-primary text-rose-ink" : ""}`} />
                  {wishlist.includes(selectedProduct.id) ? "Saved to Wishlist" : "Add to Wishlist"}
                </Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}