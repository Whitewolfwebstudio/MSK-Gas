
import React from 'react';
import { ShieldCheck, Zap, Factory, Truck } from 'lucide-react';
import { Product } from './types';

export const WHATSAPP_NUMBER = "0331-2066839";
export const WHATSAPP_LINK = `https://wa.me/923312066839`;

export const PRODUCTS: Product[] = [
  {
    id: "fiber-cylinder-5kg",
    name: "Fiber Gas Cylinder – 5 KG",
    category: "Cylinders",
    price: "Premium Quality",
    // Reliable URL for a short yellow composite cylinder
    image: "https://jbsaeedhome.com/wp-content/uploads/2023/12/FEFE.jpg",
    description: "Ultra-lightweight and translucent fiber gas cylinder. Designed for portability without compromising safety. Perfect for small families and outdoor enthusiasts.",
    specs: {
      "Capacity": "5 KG",
      "Material": "Advanced Fiber Technology",
      "Empty Weight": "3.5 KG (approx.)",
      "Corrosion": "Rust-Free",
      "Transparency": "Visible Gas Level"
    },
    features: ["Non-Explosive Design", "Lightweight Portability", "Modern Aesthetic", "UV Resistant"],
    usage: ["Home Cooking", "Camping", "Outdoor BBQ"],
    certification: "OGRA Authorized & Certified"
  },
  {
    id: "fiber-cylinder-10kg",
    name: "Fiber Gas Cylinder – 10 KG",
    category: "Cylinders",
    price: "Premium Quality",
    // Reliable URL for a tall yellow composite cylinder
    image: "https://telebrandsdeals.com/cdn/shop/files/fiber_cylinder_yellow_4.png?v=1724226444&width=1024.jpg",
    description: "The gold standard for modern households. Combining massive capacity with high-tech fiber construction for ultimate peace of mind.",
    specs: {
      "Capacity": "10 KG",
      "Material": "Composite Fiber Reinforced",
      "Empty Weight": "5.2 KG (approx.)",
      "Explosion Proof": "100% Tested",
      "Transparency": "Visible Gas Level"
    },
    features: ["Non-Explosive Safety", "Rust-Free Construction", "High Durability", "Eco-Friendly Materials"],
    usage: ["Home Cooking", "Commercial Restaurants", "Large Events"],
    certification: "OGRA Authorized & Certified"
  },
  {
    id: "gas-stove-premium",
    name: "MSK Premium Gas Stove",
    category: "Stoves",
    price: "Best Value",
    // Reliable URL for a stainless steel single burner stove
    image: "https://pk-live-21.slatic.net/kf/See082565d28a46138dbe1c4295c99be0V.jpg",
    description: "High-efficiency single-burner gas stove with automatic ignition and premium stainless steel finish. Built for heavy-duty daily use.",
    specs: {
      "Burner": "1 Brass Burner",
      "Surface": "Stainless Steel",
      "Ignition": "Auto Ignition",
      "Technology": "Japanese Combustion Tech"
    },
    features: ["Heavy-duty Pan Support", "Easy-to-clean Surface", "Compact Design"],
    usage: ["Modern Kitchens", "Dorm Rooms", "Portable Cooking"],
    certification: "ISO Standard Components"
  },
  {
    id: "gas-regulator",
    name: "Smart Safety Gas Regulator",
    category: "Accessories",
    price: "Safety First",
    // Reliable URL for a silver gas regulator
    image: "https://5.imimg.com/data5/SELLER/Default/2021/2/NK/EY/WD/1080909/lpg-gas-cylinder-regulator.jpg",
    description: "Advanced safety regulator with auto-shutoff feature in case of leaks. Built for high-pressure precision and compatible with MSK cylinders.",
    specs: {
      "Type": "Low Pressure Safety Regulator",
      "Safety": "Leak Protection Valve",
      "Connection": "Universal Fitting",
      "Material": "Zinc Alloy"
    },
    features: ["Leak Protection", "Easy Installation", "Standard Fitting"],
    usage: ["Residential", "Commercial"],
    certification: "International Safety Standards"
  },
  {
    id: "gas-accessories",
    name: "Premium Gas Accessories Kit",
    category: "Accessories",
    price: "Essential Pack",
    image: "https://m.media-amazon.com/images/I/61mRs2T3zuL._AC_UF894,1000_QL80_.jpg",
    description: "Complete set of high-quality gas hoses, clamps, and fittings to ensure a leak-proof setup.",
    specs: {
      "Hose Material": "Braided Reinforced Rubber",
      "Clamps": "Stainless Steel",
      "Length": "Customizable"
    },
    features: ["Weather Resistant", "Heat Resistant", "High Strength"],
    usage: ["General Gas Installations"],
    certification: "Quality Assured"
  }
];

export const TRUST_POINTS = [
  { icon: <ShieldCheck size={32} />, title: "OGRA Certified", desc: "Fully authorized safety standards." },
  { icon: <Zap size={32} />, title: "Non-Explosive", desc: "Advanced fiber tech prevents explosions." },
  { icon: <Factory size={32} />, title: "Made in Pakistan", desc: "Proudly manufactured locally." },
  { icon: <Truck size={32} />, title: "Karachi Delivery", desc: "Fast delivery across the city." }
];
