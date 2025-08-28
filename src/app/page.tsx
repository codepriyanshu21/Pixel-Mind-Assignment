'use client'
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchProducts, Product } from '@/services/api'
import { useStore } from '@/stores/useStore'
import ProductCard from '@/components/ProductCard'
import SearchFilter from '@/components/SearchFilter'
import ProductModal from '@/components/ProductModal'
import AddProductForm from '@/components/AddProductForm'
import Cart from '@/components/Cart'
import FloatingCart from '@/components/FloatingCart'

export default function Home() {
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { searchQuery, selectedCategory } = useStore()

  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  })

  const filteredProducts = products?.filter((product: Product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleProductClick = (product: Product) => {
    setSelectedProductId(product.id)
  }

  const handleCloseModal = () => {
    setSelectedProductId(null)
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center text-red-600">
            Error loading products: {error.message}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center py-8">
          <h1 className="text-4xl font-bold text-black">E-Commerce Store</h1>
          <p className="text-gray-600 mt-2">Discover amazing products at great prices</p>
        </header>

        <SearchFilter />
        <AddProductForm />

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading products...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts?.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onProductClick={handleProductClick}
              />
            ))}
          </div>
        )}

        {filteredProducts?.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No products found matching your criteria.</p>
          </div>
        )}

        <ProductModal
          productId={selectedProductId}
          isOpen={!!selectedProductId}
          onClose={handleCloseModal}
        />

        <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        <FloatingCart onClick={() => setIsCartOpen(true)} />
      </div>
    </div>
  )
}