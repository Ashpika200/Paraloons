export type Product = {
  id: number;
  name: string;
  brand: string;
  price: number;
  mrp: number;
  img: string;
  category: "women" | "men" | "kids";
  tag?: string;
  colors?: string[];
};

const pic = (seed: string) =>
  `https://picsum.photos/seed/${seed}/600/780.jpg`;

export const products: Product[] = [
  { id:1, name:"Floral Print A-Line Kurta", brand:"Pantaloons", price:1499, mrp:2999, img:pic("floral-kurta-women-pant"), category:"women", tag:"BESTSELLER", colors:["#E8B4B8","#4A5568","#2D3748"] },
  { id:2, name:"Slim Fit Dark Wash Jeans", brand:"AJIO", price:1299, mrp:2499, img:pic("dark-wash-jeans-men-pant"), category:"men", colors:["#1A202C","#2D3748","#4A5568"] },
  { id:3, name:"Embroidered Party Wear Dress", brand:"Pantaloons", price:2199, mrp:4499, img:pic("party-dress-embroidered-pant"), category:"women", tag:"NEW", colors:["#1A202C","#9B2C2C","#553C9A"] },
  { id:4, name:"Oversized Graphic Tee", brand:"HRX", price:699, mrp:1299, img:pic("oversized-graphic-tee-pant"), category:"men", colors:["#FFFFFF","#1A202C","#2B6CB0"] },
  { id:5, name:"Printed Palazzo Pants", brand:"Pantaloons", price:899, mrp:1799, img:pic("printed-palazzo-pants-pant"), category:"women", tag:"50% OFF", colors:["#D69E2E","#38A169","#E53E3E"] },
  { id:6, name:"Boys Printed T-Shirt", brand:"Pantaloons", price:399, mrp:799, img:pic("boys-printed-tshirt-pant"), category:"kids", colors:["#3182CE","#38A169","#D69E2E"] },
  { id:7, name:"Cotton Blend Formal Shirt", brand:"Pantaloons", price:1199, mrp:2399, img:pic("formal-shirt-cotton-pant"), category:"men", colors:["#FFFFFF","#E2E8F0","#BEE3F8"] },
  { id:8, name:"Girls Floral Frock", brand:"Pantaloons", price:599, mrp:1199, img:pic("girls-floral-frock-pant"), category:"kids", tag:"NEW", colors:["#FEB2B2","#FBD38D","#B794F4"] },
  { id:9, name:"Ribbed Crop Top", brand:"AHIKA", price:499, mrp:999, img:pic("ribbed-crop-top-women-pant"), category:"women", colors:["#1A202C","#E53E3E","#FFFFFF"] },
  { id:10, name:"Chino Shorts - Relaxed Fit", brand:"Pantaloons", price:799, mrp:1599, img:pic("chino-shorts-relaxed-pant"), category:"men", colors:["#C4B5A0","#718096","#2D3748"] },
  { id:11, name:"Anarkali Kurta Set", brand:"Pantaloons", price:2799, mrp:5599, img:pic("anarkali-kurta-set-pant"), category:"women", tag:"PREMIUM", colors:["#9B2C2C","#553C9A","#1A202C"] },
  { id:12, name:"Kids Denim Jacket", brand:"Pantaloons", price:899, mrp:1799, img:pic("kids-denim-jacket-pant"), category:"kids", tag:"50% OFF", colors:["#2B6CB0","#1A202C"] },
];

export const newArrivals: Product[] = [
  { id:101, name:"Linen Blend Co-ord Set", brand:"Pantaloons", price:2499, mrp:4999, img:pic("linen-cord-set-pant"), category:"women", tag:"JUST IN" },
  { id:102, name:"Pleated Midi Skirt", brand:"AHIKA", price:1199, mrp:2399, img:pic("pleated-midi-skirt-pant"), category:"women", tag:"JUST IN" },
  { id:103, name:"Cargo Joggers", brand:"HRX", price:1499, mrp:2999, img:pic("cargo-joggers-men-pant"), category:"men", tag:"JUST IN" },
  { id:104, name:"Ruffle Blouse", brand:"Pantaloons", price:899, mrp:1799, img:pic("ruffle-blouse-women-pant"), category:"women", tag:"JUST IN" },
  { id:105, name:"Relaxed Fit Linen Shirt", brand:"Pantaloons", price:1599, mrp:3199, img:pic("linen-shirt-relaxed-pant"), category:"men", tag:"JUST IN" },
  { id:106, name:"Tiered Maxi Dress", brand:"Pantaloons", price:1899, mrp:3799, img:pic("tiered-maxi-dress-pant"), category:"women", tag:"JUST IN" },
];

export const categories = [
  { name: "WOMEN", count: "3200+ STYLES", img: pic("women-ethnic-wear-pant"), accent: "from-primary/20 to-transparent" },
  { name: "MEN", count: "2800+ STYLES", img: pic("men-casual-wear-pant"), accent: "from-accent/20 to-transparent" },
  { name: "KIDS", count: "1500+ STYLES", img: pic("kids-fashion-wear-pant"), accent: "from-success/20 to-transparent" },
  { name: "FOOTWEAR", count: "800+ STYLES", img: pic("footwear-sneakers-pant"), accent: "from-warm/20 to-transparent" },
];
