# LUXE Clothing Store Demo

A premium ecommerce clothing store with a dark theme and gold accents. Built with pure HTML, CSS, and JavaScript.

![LUXE Store](https://via.placeholder.com/800x400/0a0a0a/c9a962?text=LUXE+Clothing+Store)

## 🛍️ Features

### Product Catalog
- 6 premium clothing items across categories:
  - Shirts (Premium Cotton Oxford)
  - Outerwear (Tailored Wool Blazer)
  - Pants (Slim Fit Chinos)
  - Accessories (Italian Leather Belt)
  - Knitwear (Cashmere Crew Neck)
  - Footwear (Classic Oxford Shoes)
- Product cards with hover effects and quick add functionality

### Shopping Cart
- Add/remove items
- Quantity adjustment with +/- controls
- Real-time price calculations
- Persistent cart data using localStorage
- Toast notifications for user feedback

### Checkout Flow
- Multi-step checkout process
- Contact information form
- Shipping address collection
- Payment method selection (mock)
- Order summary sidebar
- Success modal on completion

### Design
- Dark theme with gold accents (#c9a962)
- Premium typography (Playfair Display + Inter)
- Responsive design for mobile and desktop
- Smooth animations and transitions
- Font Awesome icons for visual enhancement

## 🚀 Live Demo

Visit the live store: **https://urbansupplyposh-blip.github.io/clothing-store-demo/**

## 🛠️ Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox, animations
- **JavaScript (ES6+)** - No frameworks, vanilla JS only
- **localStorage** - Cart persistence
- **GitHub Pages** - Free hosting

## 📁 Project Structure

```
clothing-store-demo/
├── index.html          # Homepage with product catalog
├── cart.html           # Shopping cart page
├── checkout.html       # Checkout flow
├── css/
│   └── style.css       # All styles
├── js/
│   └── app.js          # All JavaScript functionality
└── README.md           # This file
```

## 🎯 Key Features Implemented

✅ Product catalog with 6 items  
✅ Add to cart functionality  
✅ Cart persistence (localStorage)  
✅ Quantity adjustment  
✅ Remove items from cart  
✅ Real-time total calculation  
✅ Checkout form with validation  
✅ Mock payment processing  
✅ Order confirmation  
✅ Responsive mobile design  
✅ Dark theme with gold accents  
✅ Toast notifications  

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 🔄 Cart Data Persistence

The shopping cart is stored in the browser's localStorage, so items persist:
- Between page refreshes
- Across different pages (shop → cart → checkout)
- Until the user clears browser data or completes an order

## 📝 Notes

- This is a demo store - no real payments are processed
- All product images are represented by styled placeholders with Font Awesome icons
- The checkout flow simulates order processing with a 2-second delay
- No backend required - everything runs client-side

---

Built as a demonstration of modern frontend development with vanilla HTML, CSS, and JavaScript.
