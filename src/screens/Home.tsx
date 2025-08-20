'use client'

import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { useGoogleFont } from '../utils/fonts'
import Components from '../components'
import { Link } from '@/lib'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const serifFont = useGoogleFont('Playfair Display')
  const sansFont = useGoogleFont('Inter')

  const heroSlides = [
    {
      id: 1,
      image: "https://uxcanvas.ai/api/generated-images/50f8bf7d-5dff-464b-b753-41f48631cb77/fee3fac3-a26f-48cd-8d4f-de16da9d0171",
      title: "Nueva Colección Primavera",
      subtitle: "Descubre los vestidos más elegantes de la temporada",
      cta: "Ver Colección"
    },
    {
      id: 2,
      image: "https://uxcanvas.ai/api/generated-images/50f8bf7d-5dff-464b-b753-41f48631cb77/07ac9986-364c-4c0c-b851-46299aeb4b5a",
      title: "Elegancia Atemporal",
      subtitle: "Vestidos que nunca pasan de moda",
      cta: "Explorar"
    },
    {
      id: 3,
      image: "https://uxcanvas.ai/api/generated-images/50f8bf7d-5dff-464b-b753-41f48631cb77/9297b882-d7f6-486f-b8cd-fe0854c52741",
      title: "Ocasiones Especiales",
      subtitle: "Para momentos únicos e inolvidables",
      cta: "Ver Más"
    }
  ]

  const featuredProducts = [
    {
      id: "1",
      name: "Vestido Elegante de Noche",
      price: 89000,
      originalPrice: 120000,
      image: "https://uxcanvas.ai/api/generated-images/50f8bf7d-5dff-464b-b753-41f48631cb77/07ac9986-364c-4c0c-b851-46299aeb4b5a",
      isNew: false,
      isOnSale: true,
      category: "Vestidos"
    },
    {
      id: "2",
      name: "Blusa Casual Moderna",
      price: 45000,
      image: "https://uxcanvas.ai/api/generated-images/50f8bf7d-5dff-464b-b753-41f48631cb77/0653fa50-0a8b-416e-a925-865283ad155d",
      isNew: true,
      isOnSale: false,
      category: "Tops"
    },
    {
      id: "3",
      name: "Vestido de Gala Premium",
      price: 150000,
      image: "https://uxcanvas.ai/api/generated-images/50f8bf7d-5dff-464b-b753-41f48631cb77/9297b882-d7f6-486f-b8cd-fe0854c52741",
      isNew: true,
      isOnSale: false,
      category: "Vestidos"
    },
    {
      id: "4",
      name: "Vestido Veraniego",
      price: 65000,
      originalPrice: 85000,
      image: "https://uxcanvas.ai/api/generated-images/50f8bf7d-5dff-464b-b753-41f48631cb77/c875cd61-20ad-495e-87f1-20390cce51f6",
      isNew: false,
      isOnSale: true,
      category: "Vestidos"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50/30 to-white">
      <Components.Header />
      
      {/* Hero Carousel Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <div className="relative w-full h-full">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="relative w-full h-full">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30" />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white max-w-2xl px-6">
                    <h2 
                      className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg"
                      style={{ fontFamily: serifFont }}
                    >
                      {slide.title}
                    </h2>
                    <p 
                      className="text-lg md:text-xl mb-8 drop-shadow-md opacity-90"
                      style={{ fontFamily: sansFont }}
                    >
                      {slide.subtitle}
                    </p>
                    <Button 
                      size="lg" 
                      className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-3 text-lg font-medium transition-all duration-200 transform hover:scale-105"
                      style={{ fontFamily: sansFont }}
                    >
                      {slide.cta}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
          onClick={prevSlide}
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
          onClick={nextSlide}
        >
          <ChevronRight className="h-6 w-6" />
        </Button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: serifFont }}
            >
              Productos Destacados
            </h2>
            <p 
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              style={{ fontFamily: sansFont }}
            >
              Descubre nuestra selección cuidadosamente elegida de las piezas más elegantes y modernas
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product) => (
              <Components.ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                originalPrice={product.originalPrice}
                image={product.image}
                isNew={product.isNew}
                isOnSale={product.isOnSale}
                category={product.category}
              />
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Link to="/Vestidos">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-rose-200 text-rose-600 hover:bg-rose-50 hover:border-rose-300 px-8 py-3 text-lg font-medium transition-all duration-200"
                style={{ fontFamily: sansFont }}
              >
                Ver Todos los Productos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-r from-rose-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-sm">
                <Star className="h-8 w-8 text-rose-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2" style={{ fontFamily: serifFont }}>
                Calidad Premium
              </h3>
              <p className="text-gray-600" style={{ fontFamily: sansFont }}>
                Materiales de la más alta calidad seleccionados cuidadosamente
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-sm">
                <Star className="h-8 w-8 text-rose-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2" style={{ fontFamily: serifFont }}>
                Envío Gratis
              </h3>
              <p className="text-gray-600" style={{ fontFamily: sansFont }}>
                Envío gratuito en compras superiores a $80.000
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-sm">
                <Star className="h-8 w-8 text-rose-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2" style={{ fontFamily: serifFont }}>
                Atención Personalizada
              </h3>
              <p className="text-gray-600" style={{ fontFamily: sansFont }}>
                Asesoramiento experto para encontrar tu look perfecto
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}