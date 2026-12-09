#!/usr/bin/env node
const Fastify    = require('fastify');
const path       = require('path');
const fs         = require('fs');
const nodemailer = require('nodemailer');

const fastify = Fastify({ logger: true, bodyLimit: 26214400 });

// File uploads (product images)
fastify.register(require('@fastify/multipart'), { limits: { fileSize: 25 * 1024 * 1024 } });

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

// Uploads directory (admin-uploaded product images)
const uploadsDir = path.join(__dirname, 'public', 'uploads');
try { fs.mkdirSync(uploadsDir, { recursive: true }); } catch (_) {}

console.log(`[RAVARI] Starting server on ${HOST}:${PORT}`);

// Mailer — defined early so it's available for all email functions
const nodemailerInstance = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER || 'ravari.store@gmail.com',
    pass: process.env.GMAIL_APP_PASS || '',
  },
});

// ---------------------------------------------------------------------------
// Product catalogue (rich shape used by the full React frontend)
// ---------------------------------------------------------------------------
function img(url, alt) { return { url, alt }; }

const PRODUCTS = [
  {
    id: 3, _id: '3',
    name: 'RAVARI Boho-Chic Leather-Trim Tote Bag for Women | Boho Tribal Canvas Handbag | Stylish Everyday Fashion Carry for Office, Travel & Casual Use',
    slug: 'ravari-boho-chic-leather-trim-tote-bag',
    price: 4499, salePrice: 2499, category: 'Tote Bags',
    thumbnail: '/static/images/Ravari Boho-Chic Leather-Trim Tote Bag for Women - View 2.png',
    images: [
      img('/static/images/Ravari Boho-Chic Leather-Trim Tote Bag for Women - View 2.png', 'RAVARI Boho Tote Bag — Product Shot'),
      img('/static/images/Ravari Boho-Chic Leather-Trim Tote Bag for Women - View 1.png', 'RAVARI Boho Tote Bag — Front View'),
      img('/static/images/Ravari Boho-Chic Leather-Trim Tote Bag for Women - View 3.png', 'RAVARI Boho Tote — Designed To Carry All'),
      img('/static/images/Ravari Boho-Chic Leather-Trim Tote Bag for Women - View 4.png', 'RAVARI Boho Tote — Spacious Compartments'),
      img('/static/images/Ravari Boho-Chic Leather-Trim Tote Bag for Women - View 5.png', 'RAVARI Boho Tote — Model Shot'),
      img('/static/images/Ravari Boho-Chic Leather-Trim Tote Bag for Women - View 6.png', 'RAVARI Boho Tote — Detail'),
    ],
    description: 'Boho Tribal Canvas Handbag with genuine leather trim and braided detailing. Spacious enough for a 16" laptop, water bottle, wallet & more. 3 main compartments with centre zippered divider. Dimensions: 16" × 14" × 5". Top Zip Closure | Comfortable Leather Handles | Durable Reinforced Stitching.',
    longDescription: 'A statement piece that blends artisan craft with everyday utility. Handwoven tribal canvas body with genuine leather trim. Perfect for office, travel and casual use.',
    material: ['Genuine Leather', 'Tribal Canvas', 'Braided Leather Trim'],
    dimensions: { length: '16"', width: '5"', height: '14"' },
    stock: 20, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
  {
    id: 4, _id: '4',
    name: 'RAVARI Leather Jewellery Box Organizer for Women with Mirror & Drawers | Multi Layer Jewelry Storage Case for Rings Earrings Necklace | Travel Friendly',
    slug: 'ravari-leather-jewellery-box-organizer',
    price: 5499, salePrice: 4199, category: 'Jewellery Box',
    thumbnail: '/static/images/Ravari Leather Jewellery Box - Product Shot.jpeg',
    images: [
      img('/static/images/Ravari Leather Jewellery Box - Product Shot.jpeg', 'RAVARI Jewellery Box — Product Shot'),
      img('/static/images/Ravari Leather Jewellery Box - Dimensions.jpeg', 'RAVARI Jewellery Box — Dimensions'),
      img('/static/images/Ravari Leather Jewellery Box - Lifestyle.jpg', 'RAVARI Jewellery Box — Lifestyle'),
      img('/static/images/Ravari Leather Jewellery Box - Features.jpeg', 'RAVARI Jewellery Box — Features'),
      img('/static/images/Ravari Leather Jewellery Box - Interior View.jpeg', 'RAVARI Jewellery Box — Interior'),
    ],
    description: '3-Tier Jewellery Box with built-in mirror, secure lock & key, and plush velvet interior. Stores rings, earrings, necklaces, bracelets & watches. Premium crocodile-pattern leather exterior with silver hardware. Dimensions: 8" × 6" × 5.5". Perfect for home & travel.',
    longDescription: 'Engineered for secure elegance. The RAVARI Jewellery Box features 3 pull-out tiers with a built-in mirror in the lid, a lockable clasp, and soft velvet-lined compartments. Premium crocodile-embossed leather with sturdy metallic handle and silver hardware accents.',
    material: ['Crocodile-Pattern Leather', 'Velvet Lining', 'Silver Hardware'],
    dimensions: { length: '8"', width: '6"', height: '5.5"' },
    stock: 0, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
  {
    id: 5, _id: '5',
    name: 'RAVARI Watch Box Holder Organizer for Men & Women | PU Leather with Crocodile-Embossed Dark Brown Texture',
    slug: 'ravari-watch-box-holder-organizer',
    price: 3299, salePrice: 2799, category: 'Watch Box',
    thumbnail: '/static/products/watch-box/12slot/img1.png',
    images: [
      img('/static/products/watch-box/12slot/img1.png', 'RAVARI Watch Box 12 Slot — View 1'),
      img('/static/products/watch-box/12slot/img2.png', 'RAVARI Watch Box 12 Slot — View 2'),
      img('/static/products/watch-box/12slot/img3.png', 'RAVARI Watch Box 12 Slot — View 3'),
      img('/static/products/watch-box/12slot/img4.png', 'RAVARI Watch Box 12 Slot — View 4'),
      img('/static/products/watch-box/12slot/img5.png', 'RAVARI Watch Box 12 Slot — View 5'),
      img('/static/products/watch-box/12slot/img6.png', 'RAVARI Watch Box 12 Slot — View 6'),
      img('/static/products/watch-box/12slot/img7.png', 'RAVARI Watch Box 12 Slot — View 7'),
    ],
    description: 'Premium PU Leather Watch Box with crocodile-embossed dark brown texture. Soft velvet-lined individual slots keep every watch scratch-free and securely displayed. Available in 8, 12 and 20 slot variants.',
    variantLabel: 'Slots',
    variants: [
      {
        id: '12slot', label: '12 Slots',
        price: 3299, salePrice: 2799, stock: 15,
        thumbnail: '/static/products/watch-box/12slot/img1.png',
        images: [
          img('/static/products/watch-box/12slot/img1.png', 'Watch Box 12 Slot — View 1'),
          img('/static/products/watch-box/12slot/img2.png', 'Watch Box 12 Slot — View 2'),
          img('/static/products/watch-box/12slot/img3.png', 'Watch Box 12 Slot — View 3'),
          img('/static/products/watch-box/12slot/img4.png', 'Watch Box 12 Slot — View 4'),
          img('/static/products/watch-box/12slot/img5.png', 'Watch Box 12 Slot — View 5'),
          img('/static/products/watch-box/12slot/img6.png', 'Watch Box 12 Slot — View 6'),
          img('/static/products/watch-box/12slot/img7.png', 'Watch Box 12 Slot — View 7'),
        ],
      },
      {
        id: '8slot', label: '8 Slots',
        price: 3999, salePrice: 2299, stock: 15,
        thumbnail: '/static/products/watch-box/8slot/img1.png',
        images: [
          img('/static/products/watch-box/8slot/img1.png', 'Watch Box 8 Slot — Front'),
          img('/static/products/watch-box/8slot/img2.png', 'Watch Box 8 Slot — Open'),
          img('/static/products/watch-box/8slot/img3.png', 'Watch Box 8 Slot — Detail'),
          img('/static/products/watch-box/8slot/img4.png', 'Watch Box 8 Slot — Interior'),
          img('/static/products/watch-box/8slot/img5.png', 'Watch Box 8 Slot — Lifestyle'),
          img('/static/products/watch-box/8slot/img6.png', 'Watch Box 8 Slot — Features'),
        ],
      },
      {
        id: '20slot', label: '20 Slots',
        price: 7999, salePrice: 5999, stock: 10,
        thumbnail: '/static/products/watch-box/20slot/img1.jpg',
        images: [
          img('/static/products/watch-box/20slot/img1.jpg', 'Watch Box 20 Slot — Front'),
          img('/static/products/watch-box/20slot/img2.jpg', 'Watch Box 20 Slot — Open'),
          img('/static/products/watch-box/20slot/img3.jpg', 'Watch Box 20 Slot — Detail'),
          img('/static/products/watch-box/20slot/img4.jpg', 'Watch Box 20 Slot — Interior'),
          img('/static/products/watch-box/20slot/img5.jpg', 'Watch Box 20 Slot — Lifestyle'),
        ],
      },
    ],
    stock: 15, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
  {
    id: 6, _id: '6',
    name: 'RAVARI Artisan Leather Work Apron for Men & Women | Heavy-Duty Multi-Pocket Electrician, Craft, Barber, Kitchen & Workshop Apron with Adjustable Shoulder Strap',
    slug: 'ravari-artisan-leather-work-apron',
    price: 2999, salePrice: 1899, category: 'Aprons',
    thumbnail: '/static/images/Ravari Leather Tool Apron - View 1.png',
    images: [
      img('/static/images/Ravari Leather Tool Apron - View 1.png', 'RAVARI Work Apron — Front View'),
      img('/static/images/Ravari Leather Tool Apron - View 2.png', 'RAVARI Work Apron — Detail'),
      img('/static/images/Ravari Leather Tool Apron - View 3.png', 'RAVARI Work Apron — Pockets'),
      img('/static/images/Ravari Leather Tool Apron - View 4.png', 'RAVARI Work Apron — Lifestyle'),
      img('/static/images/Ravari Leather Tool Apron - View 5.png', 'RAVARI Work Apron — Features'),
      img('/static/images/Ravari Leather Tool Apron - View 6.png', 'RAVARI Work Apron — Strap Detail'),
    ],
    description: 'Heavy-duty genuine leather work apron with multiple deep pockets for tools, accessories, and essentials. Adjustable shoulder strap fits all body types. Ideal for electricians, carpenters, barbers, chefs, and craftsmen. Durable reinforced stitching built to last.',
    material: ['Genuine Leather', 'Reinforced Stitching', 'Adjustable Straps'],
    stock: 25, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
  {
    id: 7, _id: '7',
    name: 'RAVARI Leather Sling Bag for Men & Women | Stylish Crossbody Chest Bag | Travel & Daily Use',
    slug: 'ravari-leather-sling-bag',
    price: 4599, salePrice: 2599, category: 'Sling Bags',
    thumbnail: '/static/images/Ravari Premium Brown Leather Sling Bag - View 1.png',
    images: [
      img('/static/images/Ravari Premium Brown Leather Sling Bag - View 1.png', 'RAVARI Premium Sling Bag — Front'),
      img('/static/images/Ravari Premium Brown Leather Sling Bag - View 2.png', 'RAVARI Premium Sling Bag — Side'),
      img('/static/images/Ravari Premium Brown Leather Sling Bag - View 3.png', 'RAVARI Premium Sling Bag — Detail'),
      img('/static/images/Ravari Premium Brown Leather Sling Bag - View 4.png', 'RAVARI Premium Sling Bag — Interior'),
      img('/static/images/Ravari Premium Brown Leather Sling Bag - View 5.png', 'RAVARI Premium Sling Bag — Lifestyle'),
      img('/static/images/Ravari Premium Brown Leather Sling Bag - View 6.png', 'RAVARI Premium Sling Bag — Features'),
      img('/static/images/Ravari Premium Brown Leather Sling Bag - View 7.png', 'RAVARI Premium Sling Bag — Model'),
    ],
    description: 'Stylish crossbody chest bag in premium brown leather with zipper pocket and adjustable strap. Compact yet spacious — perfect for travel and daily use.',
    material: ['Genuine Leather', 'YKK Zipper', 'Adjustable Strap'],
    variantLabel: 'Style',
    variants: [
      {
        id: 'premium', label: 'Premium',
        price: 4599, salePrice: 2599, stock: 18,
        thumbnail: '/static/images/Ravari Premium Brown Leather Sling Bag - View 1.png',
        images: [
          img('/static/images/Ravari Premium Brown Leather Sling Bag - View 1.png', 'Premium Sling Bag — Front'),
          img('/static/images/Ravari Premium Brown Leather Sling Bag - View 2.png', 'Premium Sling Bag — Side'),
          img('/static/images/Ravari Premium Brown Leather Sling Bag - View 3.png', 'Premium Sling Bag — Detail'),
          img('/static/images/Ravari Premium Brown Leather Sling Bag - View 4.png', 'Premium Sling Bag — Interior'),
          img('/static/images/Ravari Premium Brown Leather Sling Bag - View 5.png', 'Premium Sling Bag — Lifestyle'),
          img('/static/images/Ravari Premium Brown Leather Sling Bag - View 6.png', 'Premium Sling Bag — Features'),
          img('/static/images/Ravari Premium Brown Leather Sling Bag - View 7.png', 'Premium Sling Bag — Model'),
        ],
      },
      {
        id: 'vintage', label: 'Vintage',
        price: 4599, salePrice: 2599, stock: 18,
        thumbnail: '/static/images/Ravari Vintage Brown Leather Crossbody Bag - View 1.png',
        images: [
          img('/static/images/Ravari Vintage Brown Leather Crossbody Bag - View 1.png', 'Vintage Sling Bag — Front'),
          img('/static/images/Ravari Vintage Brown Leather Crossbody Bag - View 2.png', 'Vintage Sling Bag — Side'),
          img('/static/images/Ravari Vintage Brown Leather Crossbody Bag - View 3.png', 'Vintage Sling Bag — Detail'),
          img('/static/images/Ravari Vintage Brown Leather Crossbody Bag - View 4.png', 'Vintage Sling Bag — Interior'),
          img('/static/images/Ravari Vintage Brown Leather Crossbody Bag - View 5.png', 'Vintage Sling Bag — Lifestyle'),
        ],
      },
    ],
    stock: 18, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
  {
    id: 8, _id: '8',
    name: 'Ravari Ember Travel Folio Leather Wallet with Card Slots & Passport Organizer',
    slug: 'ravari-ember-travel-folio-leather-wallet',
    price: 1000, salePrice: 799, category: 'Wallets',
    thumbnail: '/static/images/Ravari Dual-Tone Organizer Wallet - Product Shot.png',
    images: [
      img('/static/images/Ravari Dual-Tone Organizer Wallet - Product Shot.png', 'Ravari Wallet — Product Shot'),
      img('/static/images/Ravari Dual-Tone Organizer Wallet - Dimensions.png', 'Ravari Wallet — Dimensions'),
      img('/static/images/Ravari Dual-Tone Organizer Wallet - Interior View.png', 'Ravari Wallet — Interior View'),
      img('/static/images/Ravari Dual-Tone Organizer Wallet - Lifestyle.png', 'Ravari Wallet — Lifestyle'),
      img('/static/images/Ravari Dual-Tone Organizer Wallet - Model Shot.png', 'Ravari Wallet — Model Shot'),
    ],
    description: 'Compact leather travel folio with dedicated card slots and passport organizer. Keep your cards, cash, boarding pass and passport organized in one sleek leather wallet. Perfect travel companion.',
    material: ['Genuine Leather', 'Card Slots', 'Passport Sleeve'],
    stock: 0, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
  {
    id: 9, _id: '9',
    name: 'Ravari Leather Women Handbag – Crocodile-Textured Designer Tote with Braided Flap Closure',
    slug: 'ravari-croc-textured-women-handbag',
    price: 2799, salePrice: 1599, category: 'Handbags',
    thumbnail: '/static/images/Ravari Croc-Textured Black Handbag - Product Shot.png',
    images: [
      img('/static/images/Ravari Croc-Textured Black Handbag - Product Shot.png', 'Ravari Croc Handbag — Product Shot'),
      img('/static/images/Ravari Croc-Textured Black Handbag - Dimensions.png', 'Ravari Croc Handbag — Dimensions'),
      img('/static/images/Ravari Croc-Textured Black Handbag - Features.png', 'Ravari Croc Handbag — Features'),
      img('/static/images/Ravari Croc-Textured Black Handbag - Lifestyle.png', 'Ravari Croc Handbag — Lifestyle'),
      img('/static/images/Ravari Croc-Textured Black Handbag - Model Shot.png', 'Ravari Croc Handbag — Model Shot'),
    ],
    description: 'Elegant crocodile-textured designer tote with signature braided flap closure. Spacious interior with structured silhouette — the perfect statement handbag for every occasion.',
    material: ['Crocodile-Textured Leather', 'Braided Closure', 'Structured Body'],
    variantLabel: 'Colour',
    variants: [
      {
        id: 'brown', label: 'Brown',
        price: 2799, salePrice: 1599, stock: 0,
        thumbnail: '/static/products/croc-handbag/brown/img1.jpg',
        images: [
          img('/static/products/croc-handbag/brown/img1.jpg', 'Croc Handbag Brown — Front'),
          img('/static/products/croc-handbag/brown/img2.jpg', 'Croc Handbag Brown — Side'),
          img('/static/products/croc-handbag/brown/img3.jpg', 'Croc Handbag Brown — Detail'),
          img('/static/products/croc-handbag/brown/img4.jpg', 'Croc Handbag Brown — Interior'),
          img('/static/products/croc-handbag/brown/img5.jpg', 'Croc Handbag Brown — Lifestyle'),
        ],
      },
      {
        id: 'black', label: 'Black',
        price: 2799, salePrice: 1599, stock: 01,
        thumbnail: '/static/images/Ravari Croc-Textured Black Handbag - Product Shot.png',
        images: [
          img('/static/images/Ravari Croc-Textured Black Handbag - Product Shot.png', 'Croc Handbag Black — Product Shot'),
          img('/static/images/Ravari Croc-Textured Black Handbag - Dimensions.png', 'Croc Handbag Black — Dimensions'),
          img('/static/images/Ravari Croc-Textured Black Handbag - Features.png', 'Croc Handbag Black — Features'),
          img('/static/images/Ravari Croc-Textured Black Handbag - Lifestyle.png', 'Croc Handbag Black — Lifestyle'),
          img('/static/images/Ravari Croc-Textured Black Handbag - Model Shot.png', 'Croc Handbag Black — Model Shot'),
        ],
      },
      {
        id: 'green', label: 'Emerald Green',
        price: 2799, salePrice: 1599, stock: 01,
        thumbnail: '/static/products/croc-handbag/green/img1.png',
        images: [
          img('/static/products/croc-handbag/green/img1.png', 'Croc Handbag Green — Front'),
          img('/static/products/croc-handbag/green/img2.png', 'Croc Handbag Green — Side'),
          img('/static/products/croc-handbag/green/img3.png', 'Croc Handbag Green — Detail'),
          img('/static/products/croc-handbag/green/img4.png', 'Croc Handbag Green — Interior'),
          img('/static/products/croc-handbag/green/img5.png', 'Croc Handbag Green — Lifestyle'),
        ],
      },
    ],
    stock: 0, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
  {
    id: 10, _id: '10',
    name: 'RAVARI Premium Leather Key Holder with Zipper Pouch & Metal Keychain | Compact Key Organizer for Car & Home Keys',
    slug: 'ravari-premium-leather-key-holder',
    price: 599, salePrice: 499, category: 'Accessories',
    thumbnail: '/static/images/Ravari Leather Key Holder Zipper Pouch - Product Shot.jpeg',
    images: [
      img('/static/images/Ravari Leather Key Holder Zipper Pouch - Product Shot.jpeg', 'RAVARI Key Holder — Product Shot'),
      img('/static/images/Ravari Leather Key Holder Zipper Pouch - Dimensions.jpeg', 'RAVARI Key Holder — Dimensions'),
      img('/static/images/Ravari Leather Key Holder Zipper Pouch - Features.jpeg', 'RAVARI Key Holder — Features'),
      img('/static/images/Ravari Leather Key Holder Zipper Pouch - Lifestyle.jpeg', 'RAVARI Key Holder — Lifestyle'),
      img('/static/images/Ravari Leather Key Holder Zipper Pouch - Car Keys Lifestyle.jpeg', 'RAVARI Key Holder — Car Keys'),
    ],
    description: 'Compact leather key holder with zippered pouch and sturdy metal keychain. Keeps car and home keys organized, scratch-free and always within reach. Premium leather finish with reinforced stitching.',
    material: ['Genuine Leather', 'Metal Keychain', 'YKK Zipper'],
    stock: 0, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
  {
    id: 11, _id: '11',
    name: 'RAVARI Premium Leather Desk Organizer with Pen Stand, Card Holder & Utility Tray | Office Table Organizer for Home & Workspace',
    slug: 'ravari-premium-leather-desk-organizer',
    price: 1299, salePrice: 1199, category: 'Accessories',
    thumbnail: '/static/images/Ravari Leather Desk Organizer - Product Shot.jpeg',
    images: [
      img('/static/images/Ravari Leather Desk Organizer - Product Shot.jpeg', 'RAVARI Desk Organizer — Product Shot'),
      img('/static/images/Ravari Leather Desk Organizer - Lifestyle.jpeg', 'RAVARI Desk Organizer — Lifestyle'),
      img('/static/products/desk-organizer/img3.jpg', 'RAVARI Desk Organizer — View 3'),
      img('/static/products/desk-organizer/img4.jpg', 'RAVARI Desk Organizer — View 4'),
      img('/static/products/desk-organizer/img5.jpg', 'RAVARI Desk Organizer — View 5'),
    ],
    description: 'Premium leather desk organizer with dedicated pen stand, card holder and utility tray. Keeps your workspace clean, organized and elegant. Crafted from genuine leather with reinforced base.',
    material: ['Genuine Leather', 'Reinforced Base', 'Metal Accents'],
    stock: 0, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
  {
    id: 12, _id: '12',
    name: 'RAVARI Premium Textured Leather Handbag with Top Handle | Structured Flap Closure Satchel | Multi-Compartment Organizer with Zipper Pocket | Elegant Carry Bag for Work, Travel & Daily Use',
    slug: 'ravari-premium-textured-leather-handbag',
    price: 2999, salePrice: 2499, category: 'Handbags',
    thumbnail: '/static/images/Ravari Premium Textured Leather Handbag - View 1.png',
    images: [
      img('/static/images/Ravari Premium Textured Leather Handbag - View 1.png', 'RAVARI Textured Handbag — Front'),
      img('/static/images/Ravari Premium Textured Leather Handbag - View 2.jpg', 'RAVARI Textured Handbag — Side'),
      img('/static/images/Ravari Premium Textured Leather Handbag - View 3.jpg', 'RAVARI Textured Handbag — Detail'),
      img('/static/images/Ravari Premium Textured Leather Handbag - View 4.png', 'RAVARI Textured Handbag — Interior'),
    ],
    description: 'Structured satchel with premium textured leather, top handle and flap closure. Multi-compartment interior with zipper pocket keeps everything organized. Perfect for work, travel and daily use.',
    material: ['Premium Textured Leather', 'Top Handle', 'Flap Closure', 'Zipper Pocket'],
    stock: 20, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
  {
  id: 13, _id: '13',
  name: 'RAVARI Genuine Leather Card Holder | Slim Compact Wallet',
  slug: 'ravari-leather-card-holder',
  price: 1099, salePrice: 549, category: 'Card Holders',
  thumbnail: '/static/products/Untitled design (1) (4).png',
  images: [
    img('/static/products/Untitled design (1) (4).png', 'RAVARI Card Holder – View 1'),
    img('/static/products/Untitled design (2) (3).png', 'RAVARI Card Holder – View 2'),
    img('/static/products/Untitled design (3) (3).png', 'RAVARI Card Holder – View 3'),
    img('/static/products/Untitled design (4) (3).png', 'RAVARI Card Holder – View 4'),
    img('/static/products/Untitled design (5) (2).png', 'RAVARI Card Holder – View 5'),
    img('/static/products/Untitled design (89).png', 'RAVARI Card Holder – View 6'),
  ],
  description: 'Premium brown leather card holder featuring a vintage textured finish, slim and lightweight design, multiple card slots for organized storage, RFID protection, strong detailed stitching, and a timeless unisex style for everyday use.',
  material: ['Genuine Leather'],
  stock: 10, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
},
    {
    id: 14, _id: '14',
    name: 'RAVARI Women\'s Premium Leather Handbag',
    slug: 'ravari-womens-premium-leather-handbag',
    price: 4999, salePrice: 2499, category: 'Handbags',
    thumbnail: '/static/images/RAVARI Women\'s Premium Leather Handbag.png',
    images: [
      img('/static/images/RAVARI Women\'s Premium Leather Handbag.png', 'RAVARI Women\'s Handbag - View 1'),
      img('/static/images/RAVARI Women\'s Premium Leather Handbag2.png', 'RAVARI Women\'s Handbag - View 2'),
      img('/static/images/RAVARI Women\'s Premium Leather Handbag3.png', 'RAVARI Women\'s Handbag - View 3'),
      img('/static/images/RAVARI Women\'s Premium Leather Handbag4.png', 'RAVARI Women\'s Handbag - View 4'),
      img('/static/images/RAVARI Women\'s Premium Leather Handbag5.png', 'RAVARI Women\'s Handbag - View 5'),
      img('/static/images/RAVARI Women\'s Premium Leather Handbag6.png', 'RAVARI Women\'s Handbag - View 6'),
      img('/static/images/RAVARI Women\'s Premium Leather Handbag7.png', 'RAVARI Women\'s Handbag - View 7'),
    ],
    description: 'Elegant handcrafted leather handbag for everyday elegance. Spacious interior with premium finish, sturdy handles and adjustable strap.',
    material: ['Premium Leather'],
    stock: 15, isNew: true, isFeatured: true, rating: 0, reviewCount: 0,
  },
  {
    id: 15, _id: '15',
    name: "RAVARI Women's Leather Handbag with Chain Strap | Stylish Crocodile Pattern Shoulder Bag | Spacious Multi-Compartment | Elegant Casual & Office",
    slug: 'ravari-womens-leather-handbag-chain-strap',
    price: 6999, salePrice: 3499, category: 'Handbags',
    thumbnail: '/static/images/Brown Handbag 1.png',
    images: [
      img('/static/images/Brown Handbag 1.png', 'RAVARI Chain Strap Handbag — Front View'),
      img('/static/images/Brown Handbag 3.png', 'RAVARI Chain Strap Handbag — Side View'),
      img('/static/images/Brown Handbag 4.png', 'RAVARI Chain Strap Handbag — Detail View'),
      img('/static/images/Untitled design (1).png', 'RAVARI Chain Strap Handbag — Lifestyle'),
      img('/static/images/Untitled design (2).png', 'RAVARI Chain Strap Handbag — Interior'),
      img('/static/images/Untitled design (3).png', 'RAVARI Chain Strap Handbag — Styled Shot'),
    ],
    description: 'Elegant crocodile-pattern shoulder bag with a stylish chain-and-leather strap. Spacious multi-compartment interior with zippered sections to organize your phone, wallet, keys, cosmetics & cards. Secure flap closure with a decorative metal clasp. Perfect for office, shopping, casual outings, dinners, travel & special occasions.',
    longDescription: "The RAVARI Women's Leather Handbag with Chain Strap pairs a sophisticated textured crocodile pattern with a refined, structured silhouette. Detailed with a combination leather-and-chain strap for an elegant look and versatile carrying convenience, plus a flap closure secured by a decorative metal clasp. Multiple interior compartments keep everyday essentials organized, making it a practical yet polished addition to any handbag collection.",
    material: ['Crocodile-Pattern Leather', 'Metal Chain Strap', 'Metal Hardware'],
    stock: 20, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  }, 
  {
    id: 16, _id: '16',
    name: "RAVARI Women's Premium Leather Shoulder Handbag | Elegant Hobo Bag with Gold Buckle | Spacious Multi-Compartment Design | Office, Casual & Everyday Use",
    slug: 'ravari-womens-premium-leather-shoulder-handbag-gold-buckle',
    price: 4999, salePrice: 2499, category: 'Handbags',
    thumbnail: '/static/images/Ravari White Handbag1.png',
    images: [
      img('/static/images/Ravari White Handbag1.png', 'RAVARI Shoulder Handbag — Front View'),
      img('/static/images/Ravari White Handbag2.png', 'RAVARI Shoulder Handbag — Side View'),
      img('/static/images/Ravari White Handbag3.png', 'RAVARI Shoulder Handbag — Detail View'),
      img('/static/images/Ravari White Handbag4.png', 'RAVARI Shoulder Handbag — Interior'),
      img('/static/images/Ravari White Handbag5.png', 'RAVARI Shoulder Handbag — Lifestyle'),
    ],
    description: 'Elegant women\'s shoulder handbag with a soft textured finish and gold-tone buckle detailing. Spacious interior for your phone, wallet, cosmetics & keys. Comfortable shoulder handle, neat stitching and a structured silhouette. Dimensions: 28 × 23 × 7 cm | Weight: 550 g. Perfect for office, shopping, travel, brunch & everyday use.',
    longDescription: "The RAVARI Women's Premium Leather Shoulder Handbag is designed for women who appreciate timeless style, everyday functionality, and elegant detailing. Featuring a soft textured leather-look finish, a refined gold-tone buckle, and a comfortable shoulder handle, it adds a sophisticated touch to both casual and professional outfits. Its spacious interior keeps your wallet, phone, cosmetics, keys and other essentials organized, and its versatile design complements both traditional and contemporary outfits, making it a great everyday bag and gift.",
    material: ['Leather-Textured PU Exterior', 'Gold-Tone Buckle Hardware'],
    dimensions: { length: '28 cm', width: '7 cm', height: '23 cm' },
    stock: 20, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
    {
    id: 17, _id: '17',
    name: "RAVARI Women's Brown Crossbody Handbag with Contrast Front Strap, Adjustable Shoulder Strap & Zip Pocket for Casual, Shopping and Everyday Use",
    slug: 'ravari-womens-brown-crossbody-handbag-contrast-front-strap',
    price: 4500, salePrice: 2099, category: 'Handbags',
    thumbnail: '/static/images/Brown Sling Bag 1.png',
    images: [
      img('/static/images/Brown Sling Bag 1.png', 'RAVARI Brown Crossbody Handbag – View 1'),
      img('/static/images/Brown Sling Bag 2.png', 'RAVARI Brown Crossbody Handbag – View 2'),
      img('/static/images/Brown Sling Bag 3.png', 'RAVARI Brown Crossbody Handbag – View 3'),
      img('/static/images/Brown Sling Bag 4.png', 'RAVARI Brown Crossbody Handbag – View 4'),
      img('/static/images/Brown Sling Bag 5.png', 'RAVARI Brown Crossbody Handbag – View 5'),
      img('/static/images/Brown Sling Bag 6.png', 'RAVARI Brown Crossbody Handbag – View 6'),
    ],
    description: "A brown crossbody handbag for women with a contrast front strap, an adjustable shoulder strap and a zip pocket. Easy to carry for casual outings, shopping and everyday use.",
    longDescription: "The RAVARI Women's Brown Crossbody Handbag pairs a clean brown finish with a contrast front strap for a distinctive look. The adjustable shoulder strap lets you wear it crossbody or on the shoulder at the length that suits you, and the zip pocket keeps small essentials secure. A practical, stylish bag for casual days, shopping trips and everyday use.",
    material: ['PU Leather Exterior', 'Adjustable Shoulder Strap', 'Zip Pocket'],
    dimensions: { length: 'TODO cm', width: 'TODO cm', height: 'TODO cm' }, // replace with real measurements
    stock: 20, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
    {
    id: 18, _id: '18',
    name: "RAVARI Premium Quilted Leather Key Holder with Zipper Pouch & Metal Keychain | Compact Organizer for Car & Home Keys for Men & Women",
    slug: 'ravari-quilted-leather-car-key-holder-zipper-pouch',
    price: 1499, salePrice: 499, category: 'Key Holders',
    thumbnail: '/static/images/Car key Chain 1.png',
    images: [
      img('/static/images/Car key Chain 1.png', 'RAVARI Quilted Leather Car Key Holder - View 1'),
      img('/static/images/Car key Chain 2.png', 'RAVARI Quilted Leather Car Key Holder - View 2'),
      img('/static/images/Car key Chain 3.png', 'RAVARI Quilted Leather Car Key Holder - View 3'),
      img('/static/images/Car key Chain 4.png', 'RAVARI Quilted Leather Car Key Holder - View 4'),
      img('/static/images/Car key Chain 5.png', 'RAVARI Quilted Leather Car Key Holder - View 5'),
    ],
    description: "Stylish black quilted key holder with a zipper pouch, polished metal keychain and clip. Compact organizer for car keys, home keys and small essentials. Suitable for men and women, and a great gift.",
    longDescription: "Upgrade your everyday key organization with the RAVARI Premium Quilted Leather Key Holder with Zipper Pouch and Metal Keychain. Designed with a stylish black quilted texture and polished silver-tone metal hardware, this compact key organizer combines elegance with everyday functionality. The secure zipper pouch provides convenient storage for small essentials, while the sturdy metal key ring and carabiner-style clip make it easy to attach your keys to a bag, belt loop, or backpack. Its sophisticated design makes it suitable for organizing car keys, home keys, and other everyday keys. Ideal for personal use or gifting, this RAVARI key holder offers a practical accessory with a premium look for both men and women.",
    material: ['Leather-Textured PU Exterior', 'Quilted Finish', 'Silver-Tone Metal Keychain & Clip', 'Zipper Closure'],
    dimensions: { length: '13.8 cm', width: '8.9 cm', height: '2.8 cm' },
    stock: 20, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
    {
    id: 19, _id: '19',
    name: 'RAVARI Luxury Jewelry Organizer Box for Women & Girls | Premium PU Leather, Combination Lock, Mirror, Removable Trays, Travel Pouch',
    slug: 'ravari-luxury-jewelry-organizer-box-combination-lock',
    price: 4599, salePrice: 3799, category: 'Jewellery Box',
    thumbnail: '/static/images/JB1.png',
    images: [
      img('/static/images/JB1.png', 'RAVARI Luxury Jewelry Organizer Box - View 1'),
      img('/static/images/JB2.png', 'RAVARI Luxury Jewelry Organizer Box - View 2'),
      img('/static/images/JB3.png', 'RAVARI Luxury Jewelry Organizer Box - View 3'),
      img('/static/images/JB4.png', 'RAVARI Luxury Jewelry Organizer Box - View 4'),
      img('/static/images/JB5.png', 'RAVARI Luxury Jewelry Organizer Box - View 5'),
    ],
    description: "Dark brown crocodile-textured jewelry organizer with a 3-digit combination lock, built-in mirror, removable trays and a travel pouch. Velvet-lined compartments for rings, earrings, bracelets, necklaces and watches. A premium gift for women and girls.",
    longDescription: "Keep your jewelry organized, protected and ready to wear with the RAVARI Luxury Jewelry Organizer Box. The crocodile-textured PU leather exterior and velvet-lined interior give it a premium look while guarding against scratches. A built-in 3-digit combination lock with a metal latch keeps valuables secure at home or on the move. Inside, removable trays, ring holders, earring compartments, bracelet holders and anti-tangle necklace hooks with a protective pocket give every piece its own place. A removable travel pouch lets you carry your favourites without disturbing the main organizer, and the built-in mirror makes it easy to try pieces on. Spacious yet compact, it holds rings, earrings, bangles, bracelets, pendants, necklaces, watches and brooches, and makes an elegant gift for birthdays, anniversaries, weddings, Diwali and Raksha Bandhan.",
    material: ['Crocodile-Textured PU Leather Exterior', 'Velvet Lining', '3-Digit Combination Lock', 'Metal Latch'],
    dimensions: { length: '21 cm', width: '18 cm', height: '7.3 cm' },
    stock: 20, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
  {
    id: 20, _id: '20',
    name: "RAVARI Premium Genuine Leather Women's Crossbody Bag | Brown Suede Finish Sling Handbag with Front Pocket, Adjustable Fabric Shoulder Strap & Gold-Tone Hardware for Daily Use",
    slug: 'ravari-genuine-leather-womens-crossbody-bag-brown-suede',
    price: 4599, salePrice: 2299, category: 'Handbags',
    thumbnail: '/static/images/Main1.png',
    images: [
      img('/static/images/Main1.png', 'RAVARI Brown Suede Leather Crossbody Bag - View 1'),
      img('/static/images/Main2.png', 'RAVARI Brown Suede Leather Crossbody Bag - View 2'),
      img('/static/images/Main3.png', 'RAVARI Brown Suede Leather Crossbody Bag - View 3'),
      img('/static/images/Main4.png', 'RAVARI Brown Suede Leather Crossbody Bag - View 4'),
      img('/static/images/Main5.png', 'RAVARI Brown Suede Leather Crossbody Bag - View 5'),
      img('/static/images/Main6.png', 'RAVARI Brown Suede Leather Crossbody Bag - View 6'),
    ],
    description: "Genuine leather crossbody sling bag in a rich brown suede finish, with an elegant front flap, extra front pocket, adjustable fabric shoulder strap and gold-tone hardware. Zip closure, 3 pockets — perfect for daily use.",
    longDescription: "Crafted from quality genuine leather with an attractive suede-textured finish, the RAVARI Women's Crossbody Bag offers a sophisticated look, distinctive texture and a premium feel for everyday styling. A stylish front flap with an additional front utility pocket keeps frequently used essentials within easy reach, while the zip closure and three pockets keep everything secure and organised. The durable dark brown adjustable fabric strap lets you carry it crossbody or on the shoulder for a comfortable fit. Gold-tone metal attachments, side strap connectors and buckle detailing complement the rich brown leather beautifully. A versatile companion for shopping, office visits, casual outings and travel — its timeless brown colour pairs easily with any outfit. Made in India.",
    material: ['Genuine Leather (Suede Finish)', 'Adjustable Fabric Shoulder Strap', 'Gold-Tone Metal Hardware', 'Zipper Closure'],
    dimensions: { length: '22.9 cm', width: '7.6 cm', height: '21.6 cm' },
    stock: 20, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
  {
    id: 21, _id: '21',
    name: 'RAVARI Voyager 35L Crocodile Embossed Leather Duffle Bag – Dark Brown',
    slug: 'ravari-voyager-35l-crocodile-embossed-leather-duffle-bag-dark-brown',
    price: 11999, salePrice: 4999, category: 'Travel Bags',
    thumbnail: '/static/images/D1.png',
    images: [
      img('/static/images/D1.png', 'RAVARI Voyager 35L crocodile embossed duffle bag – front view'),
      img('/static/images/D2.png', 'Voyager duffle bag – side view'),
      img('/static/images/D3.png', 'Voyager duffle bag – dual top handles'),
      img('/static/images/D4.png', 'Voyager duffle bag – adjustable shoulder strap'),
      img('/static/images/D5.png', 'Voyager duffle bag – front zip pocket'),
      img('/static/images/D6.png', 'Voyager duffle bag – spacious main compartment'),
      img('/static/images/D7.png', 'Voyager duffle bag – gold-tone hardware detail'),
    ],
    description: 'Spacious 35L crocodile-embossed leather duffle in dark brown with gold-tone hardware, dual handles and a detachable shoulder strap. Built for weekend getaways and business travel.',
    longDescription: 'Spacious 35L Storage: A generous 35-litre capacity gives you room for clothes, accessories, toiletries and everyday travel essentials. It is ideal for weekend getaways and overnight trips.\n\nPremium Crocodile-Embossed Finish: A rich dark brown crocodile-textured exterior, elegant gold-tone hardware and fine stitching give it a sophisticated, premium travel look.\n\nMultiple Carrying Options: Carry it by the sturdy dual top handles or by the detachable, adjustable shoulder strap.\n\nConvenient Zippered Storage: A spacious main compartment with a smooth zipper closure, plus a front zip pocket for quick access to smaller essentials.\n\nElegant and Functional Design: Strap detailing, secure metal fittings and a structured duffle silhouette make it suitable for business travel, holidays, weekend trips and everyday journeys.\n\nTravel-Friendly Dimensions: 20 × 11 × 10.6 inches (L × H × W). A stylish travel companion for men and women.',
    material: ['Crocodile-Embossed Leather', 'Gold-Tone Metal Hardware', 'Detachable Adjustable Shoulder Strap', 'Zipper Closure'],
    dimensions: { length: '20"', width: '10.6"', height: '11"' },
    stock: 25, isNew: true, isFeatured: true, rating: 0, reviewCount: 0
  },
];
// In-memory reviews (per productId). Persisted across requests, reset on restart.
const REVIEWS = {};

// ---------------------------------------------------------------------------
// Database (best-effort via pure-JS `mysql` driver; mysql2 fails on Hostinger)
// ---------------------------------------------------------------------------
let dbReady = false;
let dbError = null;
let dbHostUsed = null;
let pool = null;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function makePool(host) {
  const mysql = require('mysql2');
  return mysql.createPool({
    connectionLimit: 5, host, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'u800235524_ravari_user',
    password: process.env.DB_PASSWORD || 'Ravari@2026Secure123!',
    database: process.env.DB_NAME || 'u800235524_ravari_store',
    connectTimeout: 8000
  });
}
function query(sql, params) {
  return new Promise((resolve, reject) => {
    pool.query(sql, params || [], (err, results) => { if (err) reject(err); else resolve(results); });
  });
}

const CREATE_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255),
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    salePrice DECIMAL(10,2) NULL,
    stock INT DEFAULT 0,
    category VARCHAR(100),
    thumbnail VARCHAR(255),
    images TEXT,
    isNew TINYINT(1) DEFAULT 0,
    isFeatured TINYINT(1) DEFAULT 0,
    rating DECIMAL(3,1) DEFAULT 0,
    reviewCount INT DEFAULT 0,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`;

async function seedRows() {
  for (const p of PRODUCTS) {
    await query(
      'INSERT INTO products (id, name, slug, description, price, salePrice, stock, category, thumbnail, images, isNew, isFeatured, rating, reviewCount) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
      [p.id, p.name, p.slug, p.description, p.price, p.salePrice, p.stock, p.category, p.thumbnail, JSON.stringify(p.images || []), p.isNew ? 1 : 0, p.isFeatured ? 1 : 0, p.rating || 0, p.reviewCount || 0]
    );
  }
  console.log(`[RAVARI] ✅ Seeded ${PRODUCTS.length} products into MySQL`);
}

const CREATE_COUPONS_SQL = `
  CREATE TABLE IF NOT EXISTS coupons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(60) NOT NULL UNIQUE,
    type VARCHAR(20) NOT NULL DEFAULT 'percent',
    value DECIMAL(10,2) NOT NULL,
    minOrder DECIMAL(10,2) DEFAULT 0,
    expiresAt DATE NULL,
    active TINYINT(1) DEFAULT 1,
    usedCount INT DEFAULT 0,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`;

const CREATE_RETURNS_SQL = `
  CREATE TABLE IF NOT EXISTS returns (
    id INT AUTO_INCREMENT PRIMARY KEY,
    orderId VARCHAR(60),
    customerName VARCHAR(255),
    customerEmail VARCHAR(255),
    customerPhone VARCHAR(60),
    reason VARCHAR(100),
    description TEXT,
    status VARCHAR(40) DEFAULT 'pending',
    adminNote TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`;

const CREATE_ORDERS_SQL = `
  CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customerName VARCHAR(255),
    customerEmail VARCHAR(255),
    customerPhone VARCHAR(60),
    address TEXT,
    items TEXT,
    subtotal DECIMAL(10,2) DEFAULT 0,
    discount DECIMAL(10,2) DEFAULT 0,
    total DECIMAL(10,2) DEFAULT 0,
    couponCode VARCHAR(60),
    paymentMethod VARCHAR(20) DEFAULT 'cod',
    status VARCHAR(40) DEFAULT 'pending',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`;

const CREATE_NOTIFICATIONS_SQL = `
  CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type VARCHAR(40) DEFAULT 'info',
    title VARCHAR(255),
    message TEXT,
    orderId VARCHAR(60),
    isRead TINYINT(1) DEFAULT 0,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`;

async function setupSchemaAndSeed() {
  await query(CREATE_TABLE_SQL);
  await query(CREATE_COUPONS_SQL);
  await query(CREATE_ORDERS_SQL);
  await query(CREATE_RETURNS_SQL);
  await query(CREATE_NOTIFICATIONS_SQL);
  // Add paymentMethod column if it doesn't exist (for existing deployments)
  try { await query("ALTER TABLE orders ADD COLUMN paymentMethod VARCHAR(20) DEFAULT 'cod'"); } catch (_) {}
  // Add trackingNumber column
  try { await query("ALTER TABLE orders ADD COLUMN trackingNumber VARCHAR(120) DEFAULT NULL"); } catch (_) {}
  // Add cancelMessage column
  try { await query("ALTER TABLE orders ADD COLUMN cancelMessage TEXT DEFAULT NULL"); } catch (_) {}

  // Seed a couple of sample coupons if none exist
  try {
    const cc = await query('SELECT COUNT(*) AS c FROM coupons');
    if (cc[0].c === 0) {
      await query("INSERT INTO coupons (code,type,value,minOrder,active) VALUES ('WELCOME10','percent',10,0,1),('FLAT500','flat',500,2000,1)");
      console.log('[RAVARI] ✅ Seeded sample coupons');
    }
  } catch (e) { console.error('[RAVARI] coupon seed:', e.message); }
  // Always sync MySQL with the PRODUCTS array (truncate + re-seed)
  await query('TRUNCATE TABLE products');
  await seedRows();
  console.log(`[RAVARI] ✅ Synced ${PRODUCTS.length} products to MySQL`);
  // Analytics tables (best-effort: a failure here must never take the store down)
  try { await analytics.initSchema(); } catch (e) { console.error('[analytics] schema init failed:', e.message); }
}

function shapeRow(r) {
  let images = [];
  try { images = r.images ? JSON.parse(r.images) : []; } catch (_) { images = []; }
  if (!Array.isArray(images) || images.length === 0) images = [{ url: r.thumbnail, alt: r.name }];
  // Always use PRODUCTS array as source of truth for images/thumbnail/variants
  const source = PRODUCTS.find(p => p.id === r.id);
  return {
    id: r.id, _id: String(r.id), name: r.name, slug: r.slug, description: r.description,
    price: Number(r.price), salePrice: r.salePrice != null ? Number(r.salePrice) : null,
    stock: r.stock, category: r.category,
    thumbnail: source?.thumbnail || r.thumbnail,
    images: source?.images || images,
    isNew: !!r.isNew, isFeatured: !!r.isFeatured,
    rating: r.rating != null ? Number(r.rating) : 0, reviewCount: r.reviewCount || 0,
    variants: source?.variants || null,
    variantLabel: source?.variantLabel || null,
    material: source?.material || null,
    dimensions: source?.dimensions || null,
  };
}

async function getAllProducts() {
  if (dbReady && pool) {
    try {
      const rows = await query('SELECT * FROM products ORDER BY id ASC');
      if (rows && rows.length) return rows.map(shapeRow);
    } catch (err) { console.error('[RAVARI] products query failed:', err.message); }
  }
  return PRODUCTS;
}

async function initDatabase() {
  const hosts = [process.env.DB_HOST, 'localhost', '127.0.0.1'].filter(Boolean);
  const errors = [];
  for (let attempt = 1; attempt <= 3; attempt++) {
    for (const host of hosts) {
      try {
        pool = makePool(host);
        await query('SELECT 1');
        await setupSchemaAndSeed();
        dbReady = true; dbError = null; dbHostUsed = host;
        console.log(`[RAVARI] ✅ Database connected via ${host}`);
        return;
      } catch (err) {
        errors.push(`${host}:${err.code || ''} ${err.message}`);
        try { if (pool) pool.end(() => {}); } catch (_) {}
        pool = null;
      }
    }
    dbError = errors.slice(-3).join(' | ');
    await sleep(2000);
  }
  console.error('[RAVARI] ⚠️  DB unavailable, using in-code catalog');
}

// ---------------------------------------------------------------------------
// Customer Journey Analytics (first-party tracking + admin reports)
// ---------------------------------------------------------------------------
const analytics = require('./analytics')({
  fastify,
  query: (sql, params) => query(sql, params),
  isReady: () => dbReady && !!pool,
  getProducts: () => getAllProducts(),
  // Authoritative payment amount/status from Razorpay (best effort; never blocks an order)
  fetchGatewayPayment: async (paymentId) => {
    if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) return null;
    const Razorpay = require('razorpay');
    const rzp = new Razorpay({ key_id: RAZORPAY_KEY_ID, key_secret: RAZORPAY_KEY_SECRET });
    const p = await Promise.race([rzp.payments.fetch(paymentId), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000))]);
    return p ? { amount: Number(p.amount) / 100, status: p.status } : null;
  },
});

// ---------------------------------------------------------------------------
// Static assets: React build, product images, and product videos
// ---------------------------------------------------------------------------
const buildPath = path.join(__dirname, '../frontend/build');
if (fs.existsSync(path.join(buildPath, 'index.html'))) {
  fastify.register(require('@fastify/static'), {
    root: buildPath,
    prefix: '/',
    setHeaders: (res, filePath) => {
      // Never cache HTML (so the browser always loads the current JS bundle);
      // hashed JS/CSS/asset files are immutable and can be cached long-term.
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      } else if (/\.(js|css|png|jpe?g|gif|svg|webp|woff2?)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
    }
  });
  console.log(`[RAVARI] Serving React frontend from ${buildPath}`);
} else {
  console.log(`[RAVARI] ⚠️  React build not found at ${buildPath}`);
}

// Videos (and any extra images) served from backend/public
const backendPublic = path.join(__dirname, 'public');
if (fs.existsSync(backendPublic)) {
  fastify.register(require('@fastify/static'), { root: backendPublic, prefix: '/assets/', decorateReply: false });
  // Direct /videos and /images passthrough to backend/public
  fastify.register(require('@fastify/static'), { root: path.join(backendPublic, 'videos'), prefix: '/videos/', decorateReply: false, maxAge: '7d' });
  fastify.register(require('@fastify/static'), { root: path.join(backendPublic, 'videos'), prefix: '/static/videos/', decorateReply: false, maxAge: '7d' });
  // Product images at /static/images/ (named files)
  fastify.register(require('@fastify/static'), { root: path.join(backendPublic, 'images'), prefix: '/static/images/', decorateReply: false, maxAge: '7d' });
  // Product images at /static/products/ (organized subdirs - user-uploaded on server)
  const productsDir = path.join(backendPublic, 'products');
  try { fs.mkdirSync(productsDir, { recursive: true }); } catch (_) {}
  fastify.register(require('@fastify/static'), { root: productsDir, prefix: '/static/products/', decorateReply: false, maxAge: '7d' });
  fastify.register(require('@fastify/static'), { root: uploadsDir, prefix: '/uploads/', decorateReply: false });
  console.log(`[RAVARI] Serving videos + uploads from ${backendPublic}`);
}

// ---------------------------------------------------------------------------
// API routes
// ---------------------------------------------------------------------------
fastify.get('/api/health', async () => ({
  status: 'ok', app: 'Ravari Store',
  database: dbReady ? 'connected' : 'fallback', dbHost: dbHostUsed, dbError,
  products: (await getAllProducts()).length, time: new Date().toISOString()
}));

// List with filters + pagination -> { products, pagination }
fastify.get('/api/products', async (request) => {
  let all = await getAllProducts();
  const q = request.query || {};
  if (q.search) {
    const s = String(q.search).toLowerCase();
    all = all.filter(p => p.name.toLowerCase().includes(s) || (p.description || '').toLowerCase().includes(s));
  }
  if (q.category) all = all.filter(p => p.category === q.category);
  if (q.minPrice) all = all.filter(p => (p.salePrice || p.price) >= Number(q.minPrice));
  if (q.maxPrice) all = all.filter(p => (p.salePrice || p.price) <= Number(q.maxPrice));
  if (q.sort === 'price-low') all.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
  else if (q.sort === 'price-high') all.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
  else if (q.sort === 'newest') all.sort((a, b) => (b.stock > 0 ? 1 : 0) - (a.stock > 0 ? 1 : 0) || b.id - a.id);
  const total = all.length;
  const limit = q.limit ? parseInt(q.limit, 10) : 12;
  const page = q.page ? parseInt(q.page, 10) : 1;
  const pages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const items = all.slice(start, start + limit);
  return { products: items, pagination: { page, pages, total, limit } };
});

fastify.get('/api/products/featured', async () => {
  const all = await getAllProducts();
  const f = all.filter(p => p.isFeatured);
  return { products: f.length ? f : all };
});

fastify.get('/api/products/new', async () => {
  const all = await getAllProducts();
  const n = all.filter(p => p.isNew);
  return { products: n.length ? n : all.slice(0, 4) };
});

// Related products by category
fastify.get('/api/products/related', async (request) => {
  const { category, excludeId } = request.query || {};
  const all = await getAllProducts();
  const related = all.filter(p => p.category === category && String(p.id) !== String(excludeId)).slice(0, 4);
  return { products: related };
});

fastify.get('/api/products/categories/list', async () => {
  const all = await getAllProducts();
  const categories = [...new Set(all.map(p => p.category).filter(Boolean))];
  return { categories };
});

fastify.get('/api/products/slug/:slug', async (request, reply) => {
  const all = await getAllProducts();
  const product = all.find(p => p.slug === request.params.slug);
  if (!product) { reply.code(404); return { error: 'Product not found' }; }
  return { product, reviews: REVIEWS[product.id] || [] };
});

fastify.get('/api/products/:id', async (request, reply) => {
  const id = parseInt(request.params.id, 10);
  const all = await getAllProducts();
  const product = all.find(p => p.id === id);
  if (!product) { reply.code(404); return { error: 'Product not found' }; }
  return { product };
});

// Reviews
fastify.get('/api/reviews', async () => ({ reviews: [] }));
fastify.post('/api/reviews', async (request) => {
  const { productId, rating, comment, name } = request.body || {};
  const pid = parseInt(productId, 10);
  if (!REVIEWS[pid]) REVIEWS[pid] = [];
  const review = { id: REVIEWS[pid].length + 1, name: name || 'Customer', rating: rating || 5, comment: comment || '', createdAt: new Date().toISOString() };
  REVIEWS[pid].push(review);
  return { success: true, review };
});

// --- Admin (light auth: requires Authorization header) ---
function isAuthed(request) {
  // Signed JWT with role 'admin' (analysts get read-only access to analytics only)
  const p = analytics.auth.verify(request);
  return !!p && p.role === 'admin';
}

fastify.post('/api/auth/login', async (request, reply) => {
  const { email, password } = request.body || {};
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@ravari.in';
  const adminPass = process.env.ADMIN_PASSWORD || 'ravari@2027';
  if (email === adminEmail && password === adminPass) {
    return { success: true, token: analytics.auth.sign(email, 'admin'), user: { email, role: 'admin' } };
  }
  // Optional read-only analytics login (set ANALYST_EMAIL / ANALYST_PASSWORD env vars)
  if (process.env.ANALYST_EMAIL && process.env.ANALYST_PASSWORD && email === process.env.ANALYST_EMAIL && password === process.env.ANALYST_PASSWORD) {
    return { success: true, token: analytics.auth.sign(email, 'analyst'), user: { email, role: 'analyst' } };
  }
  reply.code(401); return { success: false, error: 'Invalid credentials' };
});

fastify.post('/api/admin/products', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  const b = request.body || {};
  const all = await getAllProducts();
  const newId = Math.max(0, ...all.map(p => p.id)) + 1;
  const images = b.images || (b.thumbnail ? [{ url: b.thumbnail, alt: b.name }] : []);
  if (dbReady && pool) {
    try {
      await query('INSERT INTO products (id, name, slug, description, price, salePrice, stock, category, thumbnail, images, isNew, isFeatured, rating, reviewCount) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
        [newId, b.name, b.slug || String(b.name||'').toLowerCase().replace(/[^a-z0-9]+/g,'-'), b.description, b.price, b.salePrice || null, b.stock || 0, b.category, b.thumbnail, JSON.stringify(images), b.isNew ? 1 : 0, b.isFeatured ? 1 : 0, 0, 0]);
    } catch (e) { reply.code(500); return { error: e.message }; }
  }
  return { success: true, product: { id: newId, _id: String(newId), ...b, images } };
});

fastify.put('/api/admin/products/:id', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  const id = parseInt(request.params.id, 10);
  const b = request.body || {};
  if (dbReady && pool) {
    try {
      await query('UPDATE products SET name=?, description=?, price=?, salePrice=?, stock=?, category=?, thumbnail=?, isNew=?, isFeatured=?, updatedAt=NOW() WHERE id=?',
        [b.name, b.description, b.price, b.salePrice || null, b.stock || 0, b.category, b.thumbnail, b.isNew ? 1 : 0, b.isFeatured ? 1 : 0, id]);
    } catch (e) { reply.code(500); return { error: e.message }; }
  }
  return { success: true };
});

fastify.delete('/api/admin/products/:id', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  const id = parseInt(request.params.id, 10);
  if (dbReady && pool) {
    try { await query('DELETE FROM products WHERE id=?', [id]); }
    catch (e) { reply.code(500); return { error: e.message }; }
  }
  return { success: true };
});

// --- Image upload (admin) ---
fastify.post('/api/admin/upload', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  try {
    const data = await request.file();
    if (!data) { reply.code(400); return { error: 'No file' }; }
    const orig = (data.filename || 'upload.png').toLowerCase().replace(/[^a-z0-9._-]/g, '_');
    const ext = orig.includes('.') ? orig.split('.').pop() : 'png';
    const base = orig.replace(/\.[^.]*$/, '').slice(0, 40) || 'image';
    const fname = `up_${Date.now()}_${base}.${ext}`;
    const buf = await data.toBuffer();
    fs.writeFileSync(path.join(uploadsDir, fname), buf);
    return { success: true, url: `/uploads/${fname}` };
  } catch (e) {
    request.log.error(e);
    reply.code(500); return { error: e.message };
  }
});

// --- Coupons ---
fastify.get('/api/coupons', async () => {
  if (dbReady && pool) {
    try { const rows = await query('SELECT * FROM coupons ORDER BY id DESC'); return { coupons: rows }; }
    catch (e) { return { coupons: [] }; }
  }
  return { coupons: [] };
});

// Public: validate a coupon code against a cart subtotal
fastify.post('/api/coupons/validate', async (request, reply) => {
  const { code, subtotal } = request.body || {};
  if (!dbReady || !pool) { reply.code(503); return { valid: false, error: 'Coupons unavailable' }; }
  try {
    const rows = await query('SELECT * FROM coupons WHERE code=? AND active=1', [String(code || '').toUpperCase()]);
    if (!rows.length) { return { valid: false, error: 'Invalid code' }; }
    const c = rows[0];
    if (c.expiresAt && new Date(c.expiresAt) < new Date()) return { valid: false, error: 'Coupon expired' };
    const sub = Number(subtotal || 0);
    if (sub < Number(c.minOrder || 0)) return { valid: false, error: `Minimum order ₹${c.minOrder}` };
    const discount = c.type === 'flat' ? Number(c.value) : Math.round(sub * Number(c.value) / 100);
    return { valid: true, code: c.code, type: c.type, value: Number(c.value), discount, minOrder: Number(c.minOrder || 0) };
  } catch (e) { reply.code(500); return { valid: false, error: e.message }; }
});

fastify.post('/api/admin/coupons', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  const b = request.body || {};
  if (!dbReady || !pool) { reply.code(503); return { error: 'DB unavailable' }; }
  try {
    await query('INSERT INTO coupons (code,type,value,minOrder,expiresAt,active) VALUES (?,?,?,?,?,?)',
      [String(b.code || '').toUpperCase(), b.type || 'percent', b.value || 0, b.minOrder || 0, b.expiresAt || null, b.active === false ? 0 : 1]);
    return { success: true };
  } catch (e) { reply.code(500); return { error: e.message }; }
});

fastify.put('/api/admin/coupons/:id', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  const b = request.body || {};
  if (!dbReady || !pool) { reply.code(503); return { error: 'DB unavailable' }; }
  try {
    await query('UPDATE coupons SET type=?, value=?, minOrder=?, expiresAt=?, active=? WHERE id=?',
      [b.type || 'percent', b.value || 0, b.minOrder || 0, b.expiresAt || null, b.active ? 1 : 0, parseInt(request.params.id, 10)]);
    return { success: true };
  } catch (e) { reply.code(500); return { error: e.message }; }
});

fastify.delete('/api/admin/coupons/:id', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) { reply.code(503); return { error: 'DB unavailable' }; }
  try { await query('DELETE FROM coupons WHERE id=?', [parseInt(request.params.id, 10)]); return { success: true }; }
  catch (e) { reply.code(500); return { error: e.message }; }
});

// --- Orders ---
fastify.get('/api/admin/orders', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) return { orders: [] };
  try {
    const rows = await query('SELECT * FROM orders ORDER BY id DESC LIMIT 200');
    return { orders: rows.map(o => ({ ...o, items: (() => { try { return JSON.parse(o.items || '[]'); } catch (_) { return []; } })() })) };
  } catch (e) { return { orders: [] }; }
});

// Public: track order by ID + email
fastify.post('/api/orders/track', async (request, reply) => {
  const { orderId, email } = request.body || {};
  if (!orderId) { reply.code(400); return { error: 'Order ID required' }; }
  if (!dbReady || !pool) { reply.code(503); return { error: 'Service unavailable' }; }
  try {
    const id = parseInt(String(orderId).replace(/^RAV/i, ''), 10);
    if (isNaN(id)) return { found: false };
    const rows = await query('SELECT * FROM orders WHERE id=?', [id]);
    if (!rows.length) return { found: false };
    const o = rows[0];
    if (email && o.customerEmail && o.customerEmail.toLowerCase() !== String(email).toLowerCase()) return { found: false };
    return { found: true, order: { ...o, items: (() => { try { return JSON.parse(o.items || '[]'); } catch(_) { return []; } })() } };
  } catch (e) { reply.code(500); return { error: e.message }; }
});

// Public: place an order (checkout)
fastify.post('/api/orders', async (request, reply) => {
  const b = request.body || {};
  if (dbReady && pool) {
    try {
      const r = await query('INSERT INTO orders (customerName,customerEmail,customerPhone,address,items,subtotal,discount,total,couponCode,paymentMethod,status) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
        [b.customerName, b.customerEmail, b.customerPhone, b.address, JSON.stringify(b.items || []), b.subtotal || 0, b.discount || 0, b.total || 0, b.couponCode || null, b.paymentMethod || 'razorpay', 'pending']);
      const orderId = r.insertId;
      try {
        await query("INSERT INTO notifications (type,title,message,orderId) VALUES (?,?,?,?)",
          ['new_order', 'New Order Received', `Order #${orderId} from ${b.customerName} — ₹${b.total}`, String(orderId)]);
      } catch(_) {}
      // Send confirmation emails (non-blocking)
      sendOrderEmails(orderId, b, 'Online Payment').catch(e => console.error('[order email]', e.message));
      analytics.hooks.orderPlaced({ orderId, method: 'razorpay', txnId: b.transactionId, total: b.total, items: b.items, ids: b.analytics });
      return { success: true, orderId };
    } catch (e) { reply.code(500); return { error: e.message }; }
  }
  return { success: true, orderId: null };
});

fastify.put('/api/admin/orders/:id/status', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) { reply.code(503); return { error: 'DB unavailable' }; }
  try { await query('UPDATE orders SET status=? WHERE id=?', [(request.body || {}).status || 'pending', parseInt(request.params.id, 10)]); analytics.hooks.orderStatus(parseInt(request.params.id, 10), (request.body || {}).status || 'pending'); return { success: true }; }
  catch (e) { reply.code(500); return { error: e.message }; }
});

// Admin: update tracking number
fastify.put('/api/admin/orders/:id/tracking', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) { reply.code(503); return { error: 'DB unavailable' }; }
  const { trackingNumber } = request.body || {};
  try {
    await query('UPDATE orders SET trackingNumber=? WHERE id=?', [trackingNumber || null, parseInt(request.params.id, 10)]);
    return { success: true };
  } catch (e) { reply.code(500); return { error: e.message }; }
});

// Admin: cancel order with customer message
fastify.post('/api/admin/orders/:id/cancel', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) { reply.code(503); return { error: 'DB unavailable' }; }
  const { message } = request.body || {};
  const id = parseInt(request.params.id, 10);
  try {
    await query('UPDATE orders SET status=?, cancelMessage=? WHERE id=?', ['cancelled', message || null, id]);
    analytics.hooks.orderStatus(id, 'cancelled');
    // Create notification
    await query("INSERT INTO notifications (type,title,message,orderId) VALUES (?,?,?,?)",
      ['order_cancelled', 'Order Cancelled', `Order #${id} has been cancelled. Message: ${message || 'No message'}`, String(id)]);
    return { success: true };
  } catch (e) { reply.code(500); return { error: e.message }; }
});

// Admin: notifications GET
fastify.get('/api/admin/notifications', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) return { notifications: [], unreadCount: 0 };
  try {
    const rows = await query('SELECT * FROM notifications ORDER BY createdAt DESC LIMIT 50');
    const unread = rows.filter(n => !n.isRead).length;
    return { notifications: rows, unreadCount: unread };
  } catch (e) { return { notifications: [], unreadCount: 0 }; }
});

// Admin: mark notification read
fastify.put('/api/admin/notifications/:id/read', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) return { success: false };
  try { await query('UPDATE notifications SET isRead=1 WHERE id=?', [parseInt(request.params.id, 10)]); return { success: true }; }
  catch (e) { return { success: false }; }
});

// Admin: mark all notifications read
fastify.put('/api/admin/notifications/read-all', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) return { success: false };
  try { await query('UPDATE notifications SET isRead=1'); return { success: true }; }
  catch (e) { return { success: false }; }
});

// Admin: payments list
fastify.get('/api/admin/payments', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) return { payments: [] };
  try {
    const rows = await query('SELECT id, customerName, customerEmail, customerPhone, paymentMethod, total, status, couponCode, discount, createdAt FROM orders ORDER BY id DESC LIMIT 200');
    return { payments: rows };
  } catch (e) { return { payments: [] }; }
});

// Admin: analytics / chart data
fastify.get('/api/admin/analytics', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) return { daily: [], monthly: [], statusBreakdown: [] };
  try {
    const daily = await query(`
      SELECT DATE(createdAt) as date, COUNT(*) as orders, COALESCE(SUM(total),0) as revenue
      FROM orders WHERE createdAt >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY DATE(createdAt) ORDER BY date ASC`);
    const monthly = await query(`
      SELECT DATE_FORMAT(createdAt,'%b %Y') as month, COUNT(*) as orders, COALESCE(SUM(total),0) as revenue
      FROM orders WHERE createdAt >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
      GROUP BY DATE_FORMAT(createdAt,'%b %Y'), YEAR(createdAt), MONTH(createdAt)
      ORDER BY YEAR(createdAt), MONTH(createdAt) ASC`);
    const statusBreakdown = await query(`
      SELECT status, COUNT(*) as count, COALESCE(SUM(total),0) as revenue
      FROM orders GROUP BY status ORDER BY count DESC`);
    const topProducts = await query(`
      SELECT items FROM orders WHERE items IS NOT NULL AND items != '[]' ORDER BY id DESC LIMIT 100`);
    // Aggregate top products from JSON
    const productCount = {};
    topProducts.forEach(row => {
      try {
        const items = JSON.parse(row.items || '[]');
        items.forEach(i => {
          const key = i.name || i.productId;
          if (key) productCount[key] = (productCount[key] || 0) + (i.quantity || 1);
        });
      } catch(_) {}
    });
    const topProductsList = Object.entries(productCount)
      .sort((a, b) => b[1] - a[1]).slice(0, 5)
      .map(([name, count]) => ({ name, count }));
    return { daily, monthly, statusBreakdown, topProducts: topProductsList };
  } catch (e) { reply.code(500); return { error: e.message }; }
});

// Public: submit return request
fastify.post('/api/returns', async (request, reply) => {
  const b = request.body || {};
  if (!b.orderId || !b.reason) { reply.code(400); return { error: 'Order ID and reason required' }; }
  if (dbReady && pool) {
    try {
      const r = await query('INSERT INTO returns (orderId,customerName,customerEmail,customerPhone,reason,description,status) VALUES (?,?,?,?,?,?,?)',
        [b.orderId, b.customerName, b.customerEmail, b.customerPhone, b.reason, b.description || '', 'pending']);
      // Notify admin of return request
      try {
        await query("INSERT INTO notifications (type,title,message,orderId) VALUES (?,?,?,?)",
          ['return_request', 'Return Request Received', `Return request for Order #${b.orderId} from ${b.customerName} — Reason: ${b.reason}`, String(b.orderId)]);
      } catch(_) {}
      return { success: true, returnId: r.insertId };
    } catch (e) { reply.code(500); return { error: e.message }; }
  }
  return { success: true, returnId: null };
});

// Admin: get all returns
fastify.get('/api/admin/returns', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) return { returns: [] };
  try {
    const rows = await query('SELECT * FROM returns ORDER BY id DESC');
    return { returns: rows };
  } catch (e) { return { returns: [] }; }
});

// Admin: update return status
fastify.put('/api/admin/returns/:id/status', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  const b = request.body || {};
  if (!dbReady || !pool) { reply.code(503); return { error: 'DB unavailable' }; }
  try {
    await query('UPDATE returns SET status=?, adminNote=? WHERE id=?',
      [b.status || 'pending', b.adminNote || '', parseInt(request.params.id, 10)]);
    return { success: true };
  } catch (e) { reply.code(500); return { error: e.message }; }
});

// ---------------------------------------------------------------------------
// Payment — Razorpay + COD
// ---------------------------------------------------------------------------
const RAZORPAY_KEY_ID     = process.env.RAZORPAY_KEY_ID     || '';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || '';

// Create Razorpay order
fastify.post('/api/payment/razorpay/create', async (request, reply) => {
  try {
    const { amount, currency = 'INR', receipt } = request.body || {};
    if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
      return reply.code(503).send({ error: 'Razorpay not configured on server' });
    }
    const Razorpay = require('razorpay');
    const rzp = new Razorpay({ key_id: RAZORPAY_KEY_ID, key_secret: RAZORPAY_KEY_SECRET });
    const order = await rzp.orders.create({ amount: Math.round(amount * 100), currency, receipt: receipt || `rcpt_${Date.now()}` });
    return { success: true, order, key: RAZORPAY_KEY_ID };
  } catch (e) {
    const msg = e.error?.description || e.message || 'Razorpay error';
    console.error('[razorpay create]', msg, JSON.stringify(e.error || {}));
    return reply.code(500).send({ error: msg });
  }
});

// Verify Razorpay payment signature
fastify.post('/api/payment/razorpay/verify', async (request, reply) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = request.body || {};
    const crypto = require('crypto');
    const expected = crypto.createHmac('sha256', RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`).digest('hex');
    if (expected !== razorpay_signature) { reply.code(400); return { success: false, error: 'Invalid signature' }; }
    await analytics.hooks.paymentVerified({ paymentId: razorpay_payment_id, rzpOrderId: razorpay_order_id });
    return { success: true, paymentId: razorpay_payment_id };
  } catch (e) { reply.code(500); return { error: e.message }; }
});

// Public Razorpay key (for frontend)
fastify.get('/api/payment/razorpay/key', async () => ({ key: RAZORPAY_KEY_ID }));

// COD order
fastify.post('/api/orders/cod', async (request, reply) => {
  const b = request.body || {};
  if (dbReady && pool) {
    try {
      const r = await query(
        'INSERT INTO orders (customerName,customerEmail,customerPhone,address,items,subtotal,discount,total,couponCode,paymentMethod,status) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
        [b.customerName, b.customerEmail, b.customerPhone, b.address,
         JSON.stringify(b.items || []), b.subtotal || 0, b.discount || 0, b.total || 0,
         b.couponCode || null, 'cod', 'cod_pending']);
      const orderId = r.insertId;
      sendOrderEmails(orderId, b, 'Cash on Delivery').catch(e => console.error('[cod email]', e.message));
      analytics.hooks.orderPlaced({ orderId, method: 'cod', total: b.total, items: b.items, ids: b.analytics });
      return { success: true, orderId: `RAV${orderId}`, method: 'cod' };
    } catch (e) { reply.code(500); return { error: e.message }; }
  }
  return { success: true, orderId: `RAV${Date.now()}`, method: 'cod' };
});

// Admin: dashboard stats
fastify.get('/api/admin/dashboard', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) return { stats: { orders: 0, revenue: 0, customers: 0, products: 0 }, recentOrders: [] };
  try {
    const totals = await query('SELECT COUNT(*) as total, COALESCE(SUM(total),0) as revenue FROM orders');
    const custQ = await query("SELECT COUNT(DISTINCT customerEmail) as total FROM orders WHERE customerEmail IS NOT NULL AND customerEmail != ''");
    const statusQ = await query('SELECT status, COUNT(*) as cnt FROM orders GROUP BY status');
    const products = await getAllProducts();
    const recent = await query('SELECT * FROM orders ORDER BY id DESC LIMIT 10');
    const statusMap = {};
    statusQ.forEach(s => { statusMap[s.status] = Number(s.cnt); });
    return {
      stats: {
        orders: Number(totals[0].total) || 0,
        revenue: Number(totals[0].revenue) || 0,
        customers: Number(custQ[0].total) || 0,
        products: products.length,
        statusMap,
      },
      recentOrders: recent.map(o => ({ ...o, items: (() => { try { return JSON.parse(o.items || '[]'); } catch(_) { return []; } })() })),
    };
  } catch (e) { reply.code(500); return { error: e.message }; }
});

// Admin: customers (aggregated from orders)
fastify.get('/api/admin/customers', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) return { customers: [] };
  try {
    const rows = await query(`
      SELECT customerEmail as email, customerName as name, customerPhone as phone,
        COUNT(*) as orderCount, COALESCE(SUM(total),0) as totalSpent, MAX(createdAt) as lastOrder
      FROM orders
      WHERE customerEmail IS NOT NULL AND customerEmail != ''
      GROUP BY customerEmail, customerName, customerPhone
      ORDER BY totalSpent DESC
    `);
    return { customers: rows };
  } catch (e) { return { customers: [] }; }
});

// Admin: single order detail
fastify.get('/api/admin/orders/:id', async (request, reply) => {
  if (!isAuthed(request)) { reply.code(401); return { error: 'Unauthorized' }; }
  if (!dbReady || !pool) { reply.code(503); return { error: 'DB unavailable' }; }
  try {
    const rows = await query('SELECT * FROM orders WHERE id=?', [parseInt(request.params.id, 10)]);
    if (!rows.length) { reply.code(404); return { error: 'Order not found' }; }
    const o = rows[0];
    return { order: { ...o, items: (() => { try { return JSON.parse(o.items || '[]'); } catch(_) { return []; } })() } };
  } catch (e) { reply.code(500); return { error: e.message }; }
});

// Kill-switch service worker: neutralizes any stale SW from the old site
// (the previous website-builder site registered an SW that kept serving its
//  cached pages offline-first). This unregisters it and clears all caches.
const KILL_SW = "self.addEventListener('install',function(){self.skipWaiting();});" +
  "self.addEventListener('activate',function(e){e.waitUntil((async function(){" +
  "try{var ks=await caches.keys();await Promise.all(ks.map(function(k){return caches.delete(k);}));}catch(_){}" +
  "try{await self.registration.unregister();}catch(_){}" +
  "try{var cs=await self.clients.matchAll();cs.forEach(function(c){c.navigate(c.url);});}catch(_){}" +
  "})());});";
function sendKillSw(request, reply) {
  reply.type('application/javascript').header('Cache-Control', 'no-cache, no-store, must-revalidate').send(KILL_SW);
}
fastify.get('/sw.js', async (req, reply) => sendKillSw(req, reply));
fastify.get('/service-worker.js', async (req, reply) => sendKillSw(req, reply));
fastify.get('/serviceworker.js', async (req, reply) => sendKillSw(req, reply));

// SPA fallback
// ---------------------------------------------------------------------------
// SEO: sitemap.xml + per-product <title>/description/og tags in the HTML shell
// (Google, WhatsApp and Facebook read these without running JavaScript)
// ---------------------------------------------------------------------------
const SITE_URL = 'https://ravari.in';
const escAttr = (v) => String(v == null ? '' : v)
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

fastify.get('/sitemap.xml', async (request, reply) => {
  const all = await getAllProducts();
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: SITE_URL + '/', priority: '1.0' },
    { loc: SITE_URL + '/products', priority: '0.9' },
    { loc: SITE_URL + '/about', priority: '0.5' },
    { loc: SITE_URL + '/contact', priority: '0.5' },
    ...all.map(p => ({ loc: SITE_URL + '/products/' + encodeURIComponent(p.slug), priority: '0.8' })),
  ];
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(u => '  <url><loc>' + escAttr(u.loc) + '</loc><lastmod>' + today + '</lastmod><priority>' + u.priority + '</priority></url>').join('\n') +
    '\n</urlset>\n';
  reply.type('application/xml; charset=utf-8').header('Cache-Control', 'public, max-age=3600').send(xml);
});

// Cut text at a whole word (no "wit." / "Mirror &" endings)
function cutWords(text, max) {
  let s = String(text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  s = s.slice(0, max + 1).replace(/\s+\S*$/, '');
  return s.replace(/[\s,;:&\-–—|/(]+$/, '');
}

function productHtml(html, p) {
  const shortName = cutWords(String(p.name || '').split('|')[0], 50);
  const title = escAttr(shortName + ' | RAVARI');
  const price = Number(p.salePrice || p.price);
  const priceText = '₹' + price.toLocaleString('en-IN') + ' — ';
  let descText = cutWords(priceText + (p.description || shortName), 155);
  if (!/[.!?]$/.test(descText)) descText += '…';
  const desc = escAttr(descText);
  const url = escAttr(SITE_URL + '/products/' + encodeURIComponent(p.slug));
  const img = escAttr(SITE_URL + encodeURI(p.thumbnail || '/static/images/og-image.jpg'));
  const setTag = (re, tag) => { html = html.replace(re, () => tag); };
  setTag(/<title>[^<]*<\/title>/, '<title>' + title + '</title>');
  setTag(/<meta name="description"[^>]*>/, '<meta name="description" content="' + desc + '"/>');
  setTag(/<meta property="og:type"[^>]*>/, '<meta property="og:type" content="product"/>');
  setTag(/<meta property="og:title"[^>]*>/, '<meta property="og:title" content="' + title + '"/>');
  setTag(/<meta property="og:description"[^>]*>/, '<meta property="og:description" content="' + desc + '"/>');
  setTag(/<meta property="og:image"[^>]*>/, '<meta property="og:image" content="' + img + '"/>');
  setTag(/<meta property="og:image:type"[^>]*>/, '');
  setTag(/<meta property="og:image:width"[^>]*>/, '');
  setTag(/<meta property="og:image:height"[^>]*>/, '');
  setTag(/<meta property="og:url"[^>]*>/, '<meta property="og:url" content="' + url + '"/>');
  setTag(/<meta name="twitter:title"[^>]*>/, '<meta name="twitter:title" content="' + title + '"/>');
  setTag(/<meta name="twitter:description"[^>]*>/, '<meta name="twitter:description" content="' + desc + '"/>');
  setTag(/<meta name="twitter:image"[^>]*>/, '<meta name="twitter:image" content="' + img + '"/>');
  setTag(/<link rel="canonical"[^>]*>/, '<link rel="canonical" href="' + url + '"/>');

  // Product structured data (JSON-LD) for Google Search + Merchant Center free listings
  const abs = (u) => SITE_URL + encodeURI(u);
  const images = (p.images || []).map(i => (i && i.url) || i).filter(Boolean).map(abs);
  if (!images.length && p.thumbnail) images.push(abs(p.thumbnail));
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: String(p.name || '').split('|')[0].trim(),
    description: cutWords(p.longDescription || p.description || shortName, 5000),
    image: images,
    sku: String(p.id),
    brand: { '@type': 'Brand', name: 'RAVARI' },
    category: p.category || undefined,
    material: p.material || undefined,
    offers: {
      '@type': 'Offer',
      url: SITE_URL + '/products/' + encodeURIComponent(p.slug),
      priceCurrency: 'INR',
      price: price.toFixed(2),
      availability: Number(p.stock) > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: 'RAVARI' },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'IN',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 7,
      },
    },
  };
  const ldJson = JSON.stringify(ld).replace(/</g, '\\u003c');
  html = html.replace('</head>', () => '<script type="application/ld+json">' + ldJson + '</script></head>');
  return html;
}

fastify.setNotFoundHandler(async (request, reply) => {
  const indexPath = path.join(buildPath, 'index.html');
  if (!fs.existsSync(indexPath)) return reply.code(404).send({ error: 'Not found' });
  let html = fs.readFileSync(indexPath, 'utf8');
  try {
    const m = /^\/products\/([^/?#]+)/.exec(request.url || '');
    if (m) {
      const slug = decodeURIComponent(m[1]);
      const all = await getAllProducts();
      const p = all.find(x => x.slug === slug);
      if (p) html = productHtml(html, p);
    }
  } catch (err) { console.error('[RAVARI] product meta failed:', err.message); }
  return reply.type('text/html; charset=utf-8').header('Cache-Control', 'no-cache').send(html);
});

// ── Order confirmation emails ─────────────────────────────────────────────────
async function sendOrderEmails(orderId, b, paymentLabel) {
  const items = b.items || [];
  const shipping = Number(b.shipping || 0);
  const discount = Number(b.discount || 0);
  const subtotal = Number(b.subtotal || 0);
  const total    = Number(b.total    || 0);

  const itemsHtml = items.map(i => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #f0ede8;font-size:14px;color:#333;">
        ${i.image ? `<img src="${i.image}" width="44" height="44" style="object-fit:contain;vertical-align:middle;margin-right:10px;border:1px solid #eee;">` : ''}
        ${i.name}
      </td>
      <td style="padding:10px 0;border-bottom:1px solid #f0ede8;font-size:14px;color:#333;text-align:center;">${i.quantity || 1}</td>
      <td style="padding:10px 0;border-bottom:1px solid #f0ede8;font-size:14px;color:#333;text-align:right;">₹${(Number(i.price) * (i.quantity || 1)).toLocaleString('en-IN')}</td>
    </tr>`).join('');

  const orderHtml = (forAdmin) => `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e0d8cc;">
      <div style="background:#0D0B08;padding:24px 28px;text-align:center;">
        <h1 style="font-family:Georgia,serif;color:#C9A84C;font-size:26px;letter-spacing:6px;margin:0;">RAVARI</h1>
        <p style="color:rgba(255,255,255,0.55);font-size:11px;margin:6px 0 0;letter-spacing:2px;text-transform:uppercase;">
          ${forAdmin ? 'New Order Received' : 'Order Confirmed'}
        </p>
      </div>
      <div style="padding:28px;">
        ${!forAdmin ? `<p style="font-size:16px;color:#333;margin-bottom:6px;">Hi <strong>${b.customerName}</strong>,</p>
        <p style="font-size:14px;color:#555;line-height:1.6;margin-bottom:20px;">
          Thank you for your order! We've received it and will begin processing shortly.
          ${paymentLabel === 'Cash on Delivery' ? 'Please keep <strong>₹' + total.toLocaleString('en-IN') + '</strong> ready at the time of delivery.' : ''}
        </p>` : ''}
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
          <tr>
            <td style="font-size:12px;color:#888;padding-bottom:6px;text-transform:uppercase;letter-spacing:1px;">Order ID</td>
            <td style="font-size:12px;color:#888;padding-bottom:6px;text-transform:uppercase;letter-spacing:1px;text-align:center;">Qty</td>
            <td style="font-size:12px;color:#888;padding-bottom:6px;text-transform:uppercase;letter-spacing:1px;text-align:right;">Amount</td>
          </tr>
          ${itemsHtml}
        </table>
        <table style="width:100%;font-size:14px;color:#555;border-collapse:collapse;margin-bottom:20px;">
          <tr><td style="padding:4px 0;">Subtotal</td><td style="text-align:right;">₹${subtotal.toLocaleString('en-IN')}</td></tr>
          ${discount > 0 ? `<tr><td style="padding:4px 0;color:#16A34A;">Discount</td><td style="text-align:right;color:#16A34A;">−₹${discount.toLocaleString('en-IN')}</td></tr>` : ''}
          <tr><td style="padding:4px 0;">Shipping</td><td style="text-align:right;">${shipping === 0 ? 'FREE' : '₹' + shipping.toLocaleString('en-IN')}</td></tr>
          <tr style="border-top:2px solid #e0d8cc;">
            <td style="padding:10px 0 4px;font-weight:bold;font-size:16px;color:#0D0B08;">Total</td>
            <td style="text-align:right;font-weight:bold;font-size:16px;color:#C9A84C;padding:10px 0 4px;">₹${total.toLocaleString('en-IN')}</td>
          </tr>
        </table>
        <div style="background:#f8f5ef;border-left:3px solid #C9A84C;padding:14px 16px;margin-bottom:20px;">
          <p style="font-size:12px;color:#888;margin:0 0 4px;text-transform:uppercase;letter-spacing:1px;">Delivery Address</p>
          <p style="font-size:14px;color:#333;margin:0;line-height:1.6;">${b.customerName}<br>${b.address}</p>
        </div>
        <table style="width:100%;font-size:13px;color:#555;border-collapse:collapse;">
          <tr><td style="padding:3px 0;color:#888;width:120px;">Order ID</td><td><strong>RAV${orderId}</strong></td></tr>
          <tr><td style="padding:3px 0;color:#888;">Payment</td><td>${paymentLabel}</td></tr>
          ${b.customerPhone ? `<tr><td style="padding:3px 0;color:#888;">Phone</td><td>${b.customerPhone}</td></tr>` : ''}
          ${b.customerEmail ? `<tr><td style="padding:3px 0;color:#888;">Email</td><td>${b.customerEmail}</td></tr>` : ''}
        </table>
      </div>
      <div style="background:#f9f7f4;padding:16px 28px;border-top:1px solid #eee;text-align:center;">
        ${!forAdmin ? `<p style="font-size:13px;color:#555;margin:0 0 8px;">Need help? WhatsApp us at <a href="https://wa.me/919084260869" style="color:#C9A84C;">+91 90842 60869</a></p>` : ''}
        <p style="font-size:11px;color:#aaa;margin:0;">RAVARI · Lucknow, India · ravari.store@gmail.com</p>
      </div>
    </div>`;

  const ADMIN = process.env.GMAIL_USER || 'ravari.store@gmail.com';

  // Email to admin
  await mailer.sendMail({
    from: `"RAVARI Orders" <${ADMIN}>`,
    to: ADMIN,
    subject: `🛒 New Order RAV${orderId} — ₹${total.toLocaleString('en-IN')} — ${b.customerName}`,
    html: orderHtml(true),
  });

  // Email to customer (only if they provided an email)
  if (b.customerEmail && b.customerEmail.includes('@')) {
    await mailer.sendMail({
      from: `"RAVARI" <${ADMIN}>`,
      to: b.customerEmail,
      replyTo: ADMIN,
      subject: `Order Confirmed — RAV${orderId} | RAVARI`,
      html: orderHtml(false),
    });
  }
}

// ── WhatsApp Webhook ──────────────────────────────────────────────────────────
const WA_VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || 'ravari_webhook_2026';
const WA_TOKEN        = process.env.WHATSAPP_TOKEN || '';
const WA_PHONE_ID     = process.env.WHATSAPP_PHONE_ID || '';

const WA_FAQS = [
  { patterns: ['shipping','delivery','deliver','days','how long','when will','kitne din'],
    answer: '🚚 We deliver across India in *5–7 business days*. Free shipping on orders above ₹5,000. Below that, flat ₹100 shipping charge.' },
  { patterns: ['return','exchange','refund','replace','wapas','vapas'],
    answer: '↩️ We have a *7-day easy return policy*. If you\'re not happy, WhatsApp us within 7 days of delivery with your order ID and photos.' },
  { patterns: ['payment','pay','upi','card','cod','cash','online','razorpay'],
    answer: '💳 We accept *UPI, Credit/Debit Cards, Net Banking, Wallets* (via Razorpay) and *Cash on Delivery*. All online payments are 256-bit SSL secured.' },
  { patterns: ['track','tracking','order status','where is my order','order id'],
    answer: '📦 Track your order at *ravari.in/track-order*. You\'ll need your Order ID (starts with RAV) and email address.' },
  { patterns: ['price','cost','how much','rate','discount','offer','sale','coupon'],
    answer: '🏷️ Our prices range from *₹999 to ₹4,999*. We regularly offer discounts — visit ravari.in to see current offers!' },
  { patterns: ['material','leather','quality','genuine','real','full grain'],
    answer: '✨ All RAVARI products are made from *Full Grain Leather* — the highest quality leather. Durable, textured, and reinforced stitching for lasting elegance.' },
  { patterns: ['bag','wallet','handbag','tote','sling','purse','product','collection'],
    answer: '👜 We offer *Tote Bags, Sling Bags, Handbags, Wallets* and Accessories — all handcrafted in full grain leather. Visit *ravari.in* to explore!' },
  { patterns: ['cancel','cancellation'],
    answer: '❌ To cancel an order, WhatsApp us immediately with your Order ID. We can cancel before it ships. Once shipped, you can return within 7 days.' },
  { patterns: ['hi','hello','hey','namaste','hii','good morning','good evening','helo'],
    answer: '👋 Hello! Welcome to *RAVARI* — Luxury Handcrafted Leather Goods.\n\nHow can I help you today? You can ask about:\n• Shipping & delivery\n• Returns & refunds\n• Payments\n• Order tracking\n• Our products' },
  { patterns: ['contact','support','help','human','agent','call','email','talk','baat'],
    answer: '📞 Our team is here to help!\n\n📱 *WhatsApp:* +91 90842 60869\n📧 *Email:* ravari.store@gmail.com\n📍 *Address:* 4A Prakash Apartment, 44A Cantt Road, Lucknow — 226001' },
];

function waFindAnswer(text) {
  const lower = text.toLowerCase();
  for (const faq of WA_FAQS) {
    if (faq.patterns.some(p => lower.includes(p))) return faq.answer;
  }
  return '🙏 Thank you for contacting *RAVARI*!\n\nI\'m not sure about that, but our team can help!\n\n📱 *WhatsApp:* +91 90842 60869\n📧 *Email:* ravari.store@gmail.com\n\nVisit us at *ravari.in*';
}

async function waSendMessage(to, text) {
  if (!WA_TOKEN || !WA_PHONE_ID) return;
  try {
    const https = require('https');
    const body = JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'text',
      text: { body: text },
    });
    const options = {
      hostname: 'graph.facebook.com',
      path: `/v19.0/${WA_PHONE_ID}/messages`,
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${WA_TOKEN}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    };
    await new Promise((resolve, reject) => {
      const req = https.request(options, res => {
        res.on('data', () => {});
        res.on('end', resolve);
      });
      req.on('error', reject);
      req.write(body);
      req.end();
    });
  } catch (e) {
    console.error('[whatsapp send]', e.message);
  }
}

// Webhook verification (Meta calls this to verify the webhook URL)
fastify.get('/api/whatsapp/webhook', async (request, reply) => {
  const mode      = request.query['hub.mode'];
  const token     = request.query['hub.verify_token'];
  const challenge = request.query['hub.challenge'];
  if (mode === 'subscribe' && token === WA_VERIFY_TOKEN) {
    console.log('[whatsapp] Webhook verified');
    return reply.send(challenge);
  }
  return reply.code(403).send('Forbidden');
});

// Webhook receiver (Meta sends incoming messages here)
fastify.post('/api/whatsapp/webhook', async (request, reply) => {
  try {
    const body = request.body;
    if (body?.object === 'whatsapp_business_account') {
      const entry    = body.entry?.[0];
      const changes  = entry?.changes?.[0];
      const value    = changes?.value;
      const messages = value?.messages;
      if (messages?.length) {
        const msg  = messages[0];
        const from = msg.from;
        const text = msg.text?.body || '';
        console.log(`[whatsapp] Message from ${from}: ${text}`);
        const reply_text = await waGetAIReply(text);
        await waSendMessage(from, reply_text);
      }
    }
  } catch (e) {
    console.error('[whatsapp webhook]', e.message);
  }
  return reply.send({ status: 'ok' });
});

// ── Gemini AI Chat endpoint ───────────────────────────────────────────────────
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

const RAVARI_SYSTEM_PROMPT = `You are RAVARI's friendly customer support assistant. RAVARI is a luxury handcrafted leather goods brand based in Lucknow, India.

Key facts:
- Products: Tote Bags, Sling Bags, Handbags, Wallets — all Full Grain Leather, handcrafted
- Price range: ₹999 to ₹4,999
- Shipping: 5–7 business days across India. Free shipping above ₹5,000, else ₹100
- Return policy: 7-day easy returns. WhatsApp within 7 days with order ID and photos
- Payment: UPI, Credit/Debit Cards, Net Banking, Wallets (Razorpay) and Cash on Delivery
- Track orders: Track Order page on website, need Order ID (starts with RAV) and email
- WhatsApp: +91 90842 60869
- Email: ravari.store@gmail.com
- Address: 4A Prakash Apartment, 44A Cantt Road, Lucknow — 226001
- Gift wrapping available for ₹49 extra at checkout

Reply in the same language the customer uses (Hindi or English). Keep replies short, friendly and helpful. Do not make up information not listed above.`;

async function geminiChat(userMessage) {
  return new Promise((resolve) => {
    const https = require('https');
    const payload = JSON.stringify({
      system_instruction: { parts: [{ text: RAVARI_SYSTEM_PROMPT }] },
      contents: [{ role: 'user', parts: [{ text: userMessage }] }],
      generationConfig: { maxOutputTokens: 300, temperature: 0.7 },
    });
    const options = {
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) },
    };
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const text = json.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not process your request. Please WhatsApp us at +91 90842 60869.';
          resolve(text);
        } catch (_) {
          resolve('Sorry, I could not process your request. Please WhatsApp us at +91 90842 60869.');
        }
      });
    });
    req.on('error', () => resolve('Sorry, I could not process your request. Please WhatsApp us at +91 90842 60869.'));
    req.write(payload);
    req.end();
  });
}

fastify.post('/api/chat', async (request, reply) => {
  const { message } = request.body || {};
  if (!message) return reply.code(400).send({ error: 'message required' });
  if (!GEMINI_API_KEY) return reply.code(500).send({ error: 'AI not configured' });
  try {
    const response = await geminiChat(message);
    return { reply: response };
  } catch (e) {
    return reply.code(500).send({ error: e.message });
  }
});

// WhatsApp also uses Gemini AI now
async function waGetAIReply(text) {
  if (GEMINI_API_KEY) {
    return await geminiChat(text);
  }
  return waFindAnswer(text);
}

// ── Test email endpoint (admin use) ──────────────────────────────────────────
fastify.get('/api/admin/test-email', async (request, reply) => {
  const ADMIN = process.env.GMAIL_USER || 'ravari.store@gmail.com';
  try {
    await nodemailerInstance.sendMail({
      from: `"RAVARI Test" <${ADMIN}>`,
      to: ADMIN,
      subject: 'RAVARI — Email Test ✓',
      html: '<p>Email is working correctly from your RAVARI server.</p>',
    });
    return { success: true, message: `Test email sent to ${ADMIN}` };
  } catch (e) {
    return reply.code(500).send({ success: false, error: e.message, code: e.code });
  }
});

// ── Contact form ──────────────────────────────────────────────────────────────
const mailer = nodemailerInstance; // alias — defined at top of file

fastify.post('/api/contact', async (request, reply) => {
  const { name, email, phone, message } = request.body || {};
  if (!name || !email || !message) return reply.code(400).send({ error: 'Missing required fields' });

  // Send email
  try {
    await mailer.sendMail({
      from: `"RAVARI Contact" <${process.env.GMAIL_USER || 'ravari.store@gmail.com'}>`,
      to: 'ravari.store@gmail.com',
      replyTo: email,
      subject: `New Contact Message from ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e0d8cc;padding:0;">
          <div style="background:#0D0B08;padding:24px 28px;">
            <h1 style="font-family:Georgia,serif;color:#C9A84C;font-size:22px;margin:0;letter-spacing:4px;">RAVARI</h1>
            <p style="color:rgba(255,255,255,0.5);font-size:11px;margin:4px 0 0;letter-spacing:2px;text-transform:uppercase;">New Customer Message</p>
          </div>
          <div style="padding:28px;">
            <table style="width:100%;border-collapse:collapse;font-size:14px;color:#333;">
              <tr><td style="padding:8px 0;color:#888;width:100px;">Name</td><td style="padding:8px 0;font-weight:bold;">${name}</td></tr>
              <tr><td style="padding:8px 0;color:#888;">Email</td><td style="padding:8px 0;"><a href="mailto:${email}" style="color:#C9A84C;">${email}</a></td></tr>
              <tr><td style="padding:8px 0;color:#888;">Phone</td><td style="padding:8px 0;">${phone || '—'}</td></tr>
            </table>
            <hr style="border:none;border-top:1px solid #eee;margin:20px 0;">
            <p style="color:#888;font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">Message</p>
            <p style="font-size:15px;line-height:1.7;color:#222;white-space:pre-wrap;">${message}</p>
          </div>
          <div style="background:#f9f7f4;padding:16px 28px;border-top:1px solid #eee;">
            <p style="font-size:12px;color:#aaa;margin:0;">Reply directly to this email to respond to ${name}.</p>
          </div>
        </div>
      `,
    });
  } catch (mailErr) {
    console.error('[contact] email error:', mailErr.message);
    // Still save to DB even if email fails
  }

  // Save to DB
  if (dbReady && pool) {
    try {
      await query(
        'INSERT INTO contact_messages (name, email, phone, message, created_at) VALUES (?, ?, ?, ?, NOW())',
        [name, email, phone || '', message]
      );
      await query(
        "INSERT INTO notifications (type, title, message, created_at) VALUES ('contact', ?, ?, NOW())",
        [`New message from ${name}`, message.substring(0, 120)]
      );
    } catch (dbErr) {
      console.error('[contact] db error:', dbErr.message);
    }
  }

  return reply.send({ success: true });
});

// ── Customer Auth (OTP via email) ────────────────────────────────────────────
const jwt = require('jsonwebtoken');
const CUSTOMER_JWT_SECRET = process.env.CUSTOMER_JWT_SECRET || 'ravari-customer-secret-2026';
const otpStore = new Map(); // email → { otp, expires }

fastify.post('/api/customer/auth/request-otp', async (request, reply) => {
  const { email } = request.body || {};
  if (!email || !email.includes('@')) return reply.code(400).send({ error: 'Valid email required' });
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  otpStore.set(email.toLowerCase(), { otp, expires: Date.now() + 10 * 60 * 1000 });
  try {
    await mailer.sendMail({
      from: `"RAVARI" <${process.env.GMAIL_USER || 'ravari.store@gmail.com'}>`,
      to: email,
      subject: 'Your RAVARI Login OTP',
      html: `
        <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;border:1px solid #e0d8cc;">
          <div style="background:#0D0B08;padding:20px 24px;text-align:center;">
            <h1 style="font-family:Georgia,serif;color:#C9A84C;letter-spacing:6px;margin:0;font-size:22px;">RAVARI</h1>
          </div>
          <div style="padding:28px;text-align:center;">
            <p style="color:#444;margin-bottom:16px;font-size:15px;">Your one-time login code:</p>
            <div style="font-size:36px;font-weight:bold;letter-spacing:10px;color:#0D0B08;margin:20px 0;">${otp}</div>
            <p style="color:#888;font-size:13px;">Valid for 10 minutes. Do not share this code.</p>
          </div>
        </div>
      `,
    });
    return { success: true };
  } catch (e) {
    return reply.code(500).send({ error: 'Failed to send OTP. Try again.' });
  }
});

fastify.post('/api/customer/auth/verify-otp', async (request, reply) => {
  const { email, otp } = request.body || {};
  if (!email || !otp) return reply.code(400).send({ error: 'Email and OTP required' });
  const key = email.toLowerCase();
  const record = otpStore.get(key);
  if (!record || record.otp !== String(otp).trim() || Date.now() > record.expires) {
    return reply.code(401).send({ error: 'Invalid or expired OTP' });
  }
  otpStore.delete(key);
  // Look up customer name from orders
  let name = email.split('@')[0];
  try {
    if (dbReady && pool) {
      const rows = await query('SELECT customerName FROM orders WHERE customerEmail=? ORDER BY id DESC LIMIT 1', [key]);
      if (rows.length) name = rows[0].customerName;
    }
  } catch (_) {}
  const user = { email: key, name };
  const token = jwt.sign(user, CUSTOMER_JWT_SECRET, { expiresIn: '30d' });
  return { success: true, token, user };
});

// Customer: get own orders (JWT required)
fastify.get('/api/customer/orders', async (request, reply) => {
  const auth = request.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return reply.code(401).send({ error: 'Not authenticated' });
  try {
    const payload = jwt.verify(auth.slice(7), CUSTOMER_JWT_SECRET);
    if (!dbReady || !pool) return { orders: [] };
    const rows = await query(
      'SELECT id, status, total, subtotal, discount, shipping, paymentMethod, createdAt, items FROM orders WHERE customerEmail=? ORDER BY id DESC',
      [payload.email]
    );
    const orders = rows.map(r => ({ ...r, items: safeJson(r.items, []) }));
    return { orders };
  } catch (e) {
    return reply.code(401).send({ error: 'Invalid token' });
  }
});

function safeJson(str, def) { try { return JSON.parse(str || '[]'); } catch { return def; } }

// ── Return form with image upload ─────────────────────────────────────────────
fastify.post('/api/returns/upload', async (request, reply) => {
  const parts = request.parts();
  const fields = {};
  const attachments = [];
  for await (const part of parts) {
    if (part.type === 'field') {
      fields[part.fieldname] = part.value;
    } else if (part.type === 'file') {
      const buf = await part.toBuffer();
      attachments.push({ filename: part.filename || 'image.jpg', content: buf });
    }
  }
  const { orderId, customerName, customerEmail, customerPhone, reason, description } = fields;
  if (!orderId || !reason) return reply.code(400).send({ error: 'Order ID and reason are required.' });
  // Save to DB
  try {
    if (dbReady && pool) {
      await query(
        'INSERT INTO returns (orderId,customerName,customerEmail,customerPhone,reason,description,status) VALUES (?,?,?,?,?,?,?)',
        [orderId, customerName || '', customerEmail || '', customerPhone || '', reason, description || '', 'pending']
      );
    }
  } catch (_) {}
  // Send email with photo attachments
  try {
    await mailer.sendMail({
      from: `"RAVARI Returns" <${process.env.GMAIL_USER || 'ravari.store@gmail.com'}>`,
      to: 'ravari.store@gmail.com',
      replyTo: customerEmail || undefined,
      subject: `Return Request — Order #${orderId} — ${reason}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;">
          <div style="background:#0D0B08;padding:20px 24px;">
            <h1 style="font-family:Georgia,serif;color:#C9A84C;letter-spacing:4px;margin:0;">RAVARI</h1>
            <p style="color:#aaa;font-size:11px;margin:4px 0 0;text-transform:uppercase;letter-spacing:2px;">Return Request</p>
          </div>
          <div style="padding:24px;">
            <table style="width:100%;font-size:14px;border-collapse:collapse;">
              <tr><td style="color:#888;padding:6px 0;width:140px;">Order ID</td><td style="font-weight:bold;">#${orderId}</td></tr>
              <tr><td style="color:#888;padding:6px 0;">Customer</td><td>${customerName || '—'}</td></tr>
              <tr><td style="color:#888;padding:6px 0;">Email</td><td>${customerEmail || '—'}</td></tr>
              <tr><td style="color:#888;padding:6px 0;">Phone</td><td>${customerPhone || '—'}</td></tr>
              <tr><td style="color:#888;padding:6px 0;">Reason</td><td><strong>${reason}</strong></td></tr>
              <tr><td style="color:#888;padding:6px 0;">Details</td><td>${description || '—'}</td></tr>
              <tr><td style="color:#888;padding:6px 0;">Photos</td><td>${attachments.length} file(s) attached</td></tr>
            </table>
          </div>
        </div>
      `,
      attachments,
    });
  } catch (e) { console.error('[returns] mail error:', e.message); }
  return { success: true };
});

// Start: listen first, then DB
fastify.listen({ port: PORT, host: HOST })
  .then(() => { console.log(`[RAVARI] ✅ Listening on ${HOST}:${PORT}`); initDatabase(); })
  .catch((err) => { fastify.log.error(err); process.exit(1); });

process.on('SIGTERM', () => fastify.close().then(() => process.exit(0)));
process.on('SIGINT', () => fastify.close().then(() => process.exit(0)));
