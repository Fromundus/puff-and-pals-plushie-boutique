# Puff And Pals Plushie Boutique

# Project: Kawaii Stuffed Toy Online Shop

Create a beautiful, fully responsive frontend for an online shop that sells adorable stuffed toys, plushies, teddy bears, and cute collectible soft toys.

The website should have a **kawaii-inspired design** that feels dreamy, cozy, playful, warm, and irresistibly cute. The overall experience should make visitors feel like they have entered a magical little plushie shop.

## Technology Stack
- React
- TypeScript
- Tailwind CSS
- Lucide React for icons
- Use reusable components and clean, organized code
- Frontend only — no backend, database, authentication, or real payment integration

Use mock product data and local frontend state to simulate shopping functionality.

## Design Concept

Create a premium yet playful kawaii storefront inspired by Japanese cute aesthetics, pastel stationery, plushie boutiques, and cozy gift shops.

The design should be:
- Cute and adorable
- Soft, dreamy, and comforting
- Minimal but visually charming
- Modern and easy to navigate
- Professional enough to feel like a real online store

Avoid making the website look childish, cluttered, or overly cartoonish. Maintain a clean layout with plenty of whitespace, rounded corners, soft shadows, and delightful little decorative details.

## Color Palette

Use a soft pastel color palette throughout the website.

Primary colors:
- Pastel pink: #F8C8DC
- Baby pink: #FCE4EC
- Lavender: #DCCFF7
- Pastel purple: #EDE4FF
- Cream: #FFF8EE
- Soft mint: #D8F3E8
- Baby blue: #DCEEFF

Text colors:
- Main text: #514452
- Secondary text: #8C7D91
- White: #FFFFFF

Use pastel pink as the main brand color, cream as the primary background, and lavender or mint as accent colors.

Use gradients sparingly, such as soft pink-to-lavender gradients for banners and decorative elements.

## Website Structure

### 1. Announcement Bar
At the very top, create a small pastel announcement bar displaying a cute message such as:

"♡ Free shipping on orders over ₱1,500 ♡"

Use a soft pink background with centered text.

### 2. Navigation Bar

Create a clean, cute navigation header.

Left side:
- Brand logo with a small plushie or teddy bear icon
- Brand name: "Puff & Pals"

Center navigation:
- Home
- Shop All
- Best Sellers
- New Arrivals
- About Us

Right side:
- Search icon
- Wishlist heart icon
- Shopping bag icon with cart item count

The navigation should be responsive, with a cute mobile menu on smaller screens.

Use a white or cream background, rounded elements, and subtle hover animations.

### 3. Hero Section

Create a large, visually appealing hero section with a soft pastel background.

Main headline:

"Your Little World of Cuddles ♡"

Subheading:

"Meet your new cuddle buddies! Discover the softest, sweetest plushies made to bring a little happiness to your everyday."

Primary button:
"Shop Plushies"

Secondary button:
"Meet Our Pals"

Include a large, adorable plushie image on the right side, preferably a collection of teddy bears, bunny plushies, and pastel stuffed animals.

Add cute decorative elements such as:
- Floating hearts
- Small stars
- Clouds
- Flowers
- Sparkles

Use gentle floating animations, but keep them subtle.

On mobile, stack the text and image vertically.

### 4. Shop by Category

Create a section titled:

"Find Your Cuddle Buddy"

Display four cute category cards:

- Teddy Bears 🧸
- Bunny Plushies 🐰
- Animal Friends 🐻
- Mini Plushies 🌷

Each category card should have:
- A cute product image
- A pastel-colored background
- Rounded corners
- Category name
- A subtle hover animation

Make the cards clickable to filter or display products from that category.

### 5. Featured Products

Create a product section titled:

"Our Most Huggable Pals"

Include a small subtitle:

"These little cuties are everyone's favorites!"

Display 4 to 8 product cards in a responsive grid.

Each product card should include:
- Large product image
- Product name
- Price in Philippine pesos (₱)
- Optional badge such as "Best Seller", "New", or "Almost Gone"
- Wishlist heart button
- Add to Cart button

Example products:

1. Cloudy the Bunny — ₱599
2. Mochi the Bear — ₱699
3. Strawberry Milk Kitty — ₱549
4. Sleepy Panda — ₱799
5. Daisy the Duck — ₱499
6. Little Moon Rabbit — ₱649
7. Peachy Hamster — ₱399
8. Starry Night Teddy — ₱899

Use adorable, high-quality plush toy images. Product images should have consistent dimensions, soft backgrounds, and a clean presentation.

Add subtle hover effects where the product image slightly enlarges and the card gently lifts.

### 6. Cute Promotional Banner

Create a full-width pastel promotional section.

Headline:

"A Little Cuddle Goes a Long Way"

Description:

"Whether it's a gift for someone special or a little treat for yourself, our plushies are here to make every day softer."

Button:
"Find Your Perfect Plushie"

Use a soft lavender or pink gradient background with a large cute plushie illustration.

### 7. New Arrivals

Create a section titled:

"Freshly Hugged & Ready for You"

Display 4 new plushie products using the same product card design.

Include a "View All New Arrivals" button.

### 8. Brand Story Section

Create a cute and cozy brand introduction section.

Headline:

"Made for Little Moments of Happiness"

Description:

"At Puff & Pals, we believe everyone deserves a little extra comfort. Our adorable plushies are designed to bring smiles, warm hugs, and happy memories. Whether you're collecting your favorite characters or searching for the perfect gift, there's always a little pal waiting for you."

Include:
- A cute plushie image
- A soft pastel background
- A "More About Us" button

### 9. Customer Reviews

Create a testimonial section titled:

"Love Notes from Our Cuddle Club"

Display three cute review cards with:
- Customer name
- 5-star rating
- Short review
- Small decorative heart or flower

Example reviews:

"Cloudy is SO soft! I literally bring her everywhere. ♡"

"My order arrived beautifully packaged. It felt like receiving a little gift!"

"The cutest plushie shop ever. I already want to buy another one!"

Use rounded cards with subtle pastel backgrounds.

### 10. Newsletter Section

Create a newsletter subscription section with a pastel pink background.

Headline:

"Join Our Cuddle Club ♡"

Description:

"Get 10% off your first order and receive cute updates, new arrivals, and little surprises!"

Include:
- Email input field
- Subscribe button
- Small decorative plushie illustration

Frontend only: validate the email and show a cute success message after submission.

### 11. Footer

Create a cute, organized footer with:

Brand:
"Puff & Pals"

Description:
"Little plushies, big happiness."

Links:
- Shop
- About Us
- Contact
- FAQs
- Shipping & Returns

Social media icons:
- Instagram
- TikTok
- Facebook

Add a small copyright notice and a cute message:

"Made with love and a little bit of fluff ♡"

## Functional Requirements

Although this is frontend only, the website should have working interactive features:

1. Add to Cart:
   - Add products to the cart
   - Update cart item count
   - Display a cute toast notification when an item is added

2. Shopping Cart:
   - Open a cart drawer or side panel
   - Show selected products, images, prices, and quantities
   - Allow users to increase or decrease quantities
   - Allow users to remove products
   - Calculate subtotal dynamically
   - Display a checkout button with a frontend-only placeholder message

3. Wishlist:
   - Allow users to add and remove products from their wishlist
   - Update the wishlist icon state

4. Search:
   - Search products by name
   - Display matching products
   - Show a cute empty state when no products match

5. Category Filtering:
   - Filter products by category

6. Product Details:
   - Clicking a product opens a product detail modal or page
   - Show product image, name, description, price, and quantity selector
   - Include an Add to Cart button

7. Newsletter:
   - Validate email input
   - Show a success message after subscribing

8. Navigation:
   - All navigation links should work
   - Smooth scrolling for relevant sections

Use React state for all frontend interactions.

## UI and UX Details

- Use a modern, rounded sans-serif font such as Nunito or Quicksand
- Use large rounded buttons with soft pastel backgrounds
- Use rounded product cards with consistent spacing
- Use subtle shadows rather than harsh borders
- Add smooth transitions for buttons, cards, and navigation
- Use cute icons such as hearts, stars, flowers, and shopping bags
- Include hover states and focus states
- Use responsive layouts for mobile, tablet, and desktop
- Ensure good accessibility and readable text contrast
- Avoid excessive animations or distracting visual effects

## Image Direction

Use high-quality images of adorable stuffed toys and plushies.

Preferred image style:
- Soft studio lighting
- Cream or pastel backgrounds
- Fluffy textures
- Cute teddy bears, bunnies, cats, ducks, and other plush animals
- A cohesive aesthetic across all product images

Use real plushie product photography or appropriate image assets rather than generic abstract placeholders.

If image assets are unavailable, use suitable placeholder images that can easily be replaced later.

## Final Goal

The final website should look like a complete, polished, premium kawaii plushie e-commerce storefront.

It should feel like a real online boutique that customers would love browsing and shopping from.

Prioritize beautiful visual design, cute product presentation, responsive layouts, and functional frontend interactions.

Build the complete frontend using React and TypeScript, with clean reusable components and mock data. Do not implement any backend functionality.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c2f753d7-c948-4666-ae26-cca82cbd72e5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
