"use client";

import React from "react";
import { Star, ShoppingCart, Heart } from "lucide-react";
import type { ProductCard } from "@/types";

interface ProductCarouselProps {
  products: ProductCard[];
}

export default function ProductCarousel({ products }: ProductCarouselProps) {
  if (!products || products.length === 0) return null;

  return (
    <div className="mt-4 pt-3 border-t border-claude-dark-border">
      <p className="text-xs font-medium text-claude-text-secondary uppercase tracking-wider mb-3">
        Recommended Products
      </p>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 snap-x">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex-shrink-0 w-44 bg-claude-dark border border-claude-dark-border
                       rounded-xl overflow-hidden hover:border-claude-rust/40
                       transition-all duration-200 group snap-start"
          >
            {/* Image area */}
            <div className="relative h-32 bg-[#0D0D0C] flex items-center justify-center overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              />
              {product.badge && (
                <span className="absolute top-2 left-2 text-[10px] font-semibold bg-claude-rust text-white px-2 py-0.5 rounded-md">
                  {product.badge}
                </span>
              )}
              <button
                className="absolute top-2 right-2 p-1 bg-claude-dark/60 rounded-full
                           text-claude-text-secondary hover:text-red-400 transition-colors
                           opacity-0 group-hover:opacity-100"
              >
                <Heart size={12} />
              </button>
            </div>

            {/* Info */}
            <div className="p-3">
              <p className="text-xs font-medium text-claude-text-primary truncate leading-tight">
                {product.name}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-1 mt-1.5">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={10}
                      className={
                        i < Math.floor(product.rating)
                          ? "text-amber-400 fill-amber-400"
                          : "text-claude-dark-border"
                      }
                    />
                  ))}
                </div>
                <span className="text-[10px] text-claude-text-secondary">
                  ({product.reviews.toLocaleString()})
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1.5 mt-2">
                <span className="text-sm font-bold text-claude-text-primary">
                  {product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-[10px] text-claude-text-secondary line-through">
                    {product.originalPrice}
                  </span>
                )}
              </div>

              {/* Add to cart */}
              <button
                className="w-full mt-2.5 flex items-center justify-center gap-1.5
                           bg-claude-rust/10 hover:bg-claude-rust text-claude-rust hover:text-white
                           border border-claude-rust/30 hover:border-claude-rust
                           text-[11px] font-medium py-1.5 rounded-lg transition-all duration-150"
              >
                <ShoppingCart size={12} />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
