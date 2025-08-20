'use client'

import React, { useState } from 'react'
import { Heart, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useGoogleFont } from '../utils/fonts'

interface ProductCardProps {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  isNew?: boolean
  isOnSale?: boolean
  category: string
}

export default function ProductCard({ 
  id, 
  name, 
  price, 
  originalPrice, 
  image, 
  isNew = false, 
  isOnSale = false,
  category 
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const sansFont = useGoogleFont('Inter')
  const serifFont = useGoogleFont('Playfair Display')

  return (
    <Card 
      className="group cursor-pointer border-0 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 bg-white overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className="p-0">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gray-50 aspect-[4/5]">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {isNew && (
              <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs px-2 py-1">
                Nuevo
              </Badge>
            )}
            {isOnSale && (
              <Badge className="bg-rose-500 hover:bg-rose-600 text-white text-xs px-2 py-1">
                Oferta
              </Badge>
            )}
          </div>

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="icon"
            className={`absolute top-3 right-3 bg-white/80 hover:bg-white transition-all duration-200 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={(e) => {
              e.stopPropagation()
              setIsLiked(!isLiked)
            }}
          >
            <Heart 
              className={`h-4 w-4 transition-colors duration-200 ${
                isLiked ? 'fill-rose-500 text-rose-500' : 'text-gray-600'
              }`} 
            />
          </Button>

          {/* Quick Add Button */}
          <div className={`absolute bottom-3 left-3 right-3 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}>
            <Button 
              className="w-full bg-gray-900 hover:bg-gray-800 text-white transition-colors duration-200"
              onClick={(e) => {
                e.stopPropagation()
                // Add to cart logic here
              }}
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              Agregar al Carrito
            </Button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-2">
          <div className="text-xs text-gray-500 uppercase tracking-wide" style={{ fontFamily: sansFont }}>
            {category}
          </div>
          
          <h3 
            className="font-medium text-gray-900 line-clamp-2 hover:text-rose-600 transition-colors duration-200" 
            style={{ fontFamily: serifFont }}
          >
            {name}
          </h3>
          
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900" style={{ fontFamily: sansFont }}>
              ${price.toLocaleString()}
            </span>
            {originalPrice && originalPrice > price && (
              <span className="text-sm text-gray-500 line-through" style={{ fontFamily: sansFont }}>
                ${originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}