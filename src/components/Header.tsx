'use client'

import React, { useState } from 'react'
import { Menu, X, Search, ShoppingBag, User, ChevronDown, Minus, Plus, Trash2, Star, Phone, Mail, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@/components/ui/navigation-menu'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useGoogleFont } from '../utils/fonts'
import { Link } from '@/lib'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const serifFont = useGoogleFont('Playfair Display')
  const sansFont = useGoogleFont('Inter')

  return (
    <header className="w-full bg-gradient-to-r from-rose-50 to-pink-50 shadow-sm border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-200">
              <img 
                src="https://uxcanvas.ai/api/generated-images/50f8bf7d-5dff-464b-b753-41f48631cb77/ba1ebd2c-fe52-466d-b0a8-87ab0362b73f" 
                alt="Livos Boutique Logo" 
                className="h-12 w-auto"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: serifFont }}>
                  Livos Boutique
                </h1>
                <p className="text-xs text-gray-600 -mt-1" style={{ fontFamily: sansFont }}>
                  Elegant Fashion
                </p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" style={{ fontFamily: sansFont }}>
            <Link 
              to="/" 
              className="text-gray-700 hover:text-rose-600 font-medium transition-colors duration-200 hover:underline underline-offset-4"
            >
              Inicio
            </Link>
            <Link 
              to="/Vestidos" 
              className="text-gray-700 hover:text-rose-600 font-medium transition-colors duration-200 hover:underline underline-offset-4"
            >
              Vestidos
            </Link>
            <Link 
              to="/Tops" 
              className="text-gray-700 hover:text-rose-600 font-medium transition-colors duration-200 hover:underline underline-offset-4"
            >
              Tops
            </Link>
            <Link 
              to="/Ofertas" 
              className="text-gray-700 hover:text-rose-600 font-medium transition-colors duration-200 hover:underline underline-offset-4"
            >
              Ofertas
            </Link>
            <Link 
              to="/Contacto" 
              className="text-gray-700 hover:text-rose-600 font-medium transition-colors duration-200 hover:underline underline-offset-4"
            >
              Contacto
            </Link>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="hidden sm:flex hover:bg-rose-100 transition-colors duration-200">
              <Search className="h-5 w-5 text-gray-700" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-rose-100 transition-colors duration-200">
              <User className="h-5 w-5 text-gray-700" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-rose-100 transition-colors duration-200 relative">
              <ShoppingBag className="h-5 w-5 text-gray-700" />
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-rose-100 transition-colors duration-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-rose-100 bg-white/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1" style={{ fontFamily: sansFont }}>
              <Link
                to="/"
                className="block px-3 py-2 text-gray-700 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Inicio
              </Link>
              <Link
                to="/Vestidos"
                className="block px-3 py-2 text-gray-700 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Vestidos
              </Link>
              <Link
                to="/Tops"
                className="block px-3 py-2 text-gray-700 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Tops
              </Link>
              <Link
                to="/Ofertas"
                className="block px-3 py-2 text-gray-700 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Ofertas
              </Link>
              <Link
                to="/Contacto"
                className="block px-3 py-2 text-gray-700 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Contacto
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}