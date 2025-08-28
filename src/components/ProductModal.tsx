'use client'
import { useState } from 'react'
import Image from 'next/image'
import { useQuery } from '@tanstack/react-query'
import { fetchProductById, Product } from '@/services/api'
import { useStore } from '@/stores/useStore'

interface ProductModalProps {
  productId: number | null
  isOpen: boolean
  onClose: () => void
}

export default function ProductModal({ productId, isOpen, onClose }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1)
  const addToCart = useStore((state) => state.addToCart)

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => fetchProductById(productId!),
    enabled: !!productId && isOpen,
  })

  const handleAddToCart = () => {
    if (product) {
      addToCart(product)
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold">Product Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {isLoading ? (
          <div className="p-6">Loading...</div>
        ) : product ? (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative h-80">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
                <p className="text-2xl text-green-600 font-bold mb-4">
                  ${product.price}
                </p>
                <div className="flex items-center mb-4">
                  <span className="text-yellow-400 text-xl">★</span>
                  <span className="ml-2 text-gray-600">
                    {product.rating.rate} ({product.rating.count} reviews)
                  </span>
                </div>
                <p className="text-gray-700 mb-4">{product.description}</p>
                <div className="mb-4">
                  <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700">
                    {product.category}
                  </span>
                </div>
                <div className="flex items-center space-x-4 mb-6">
                  <label htmlFor="quantity" className="font-semibold">
                    Quantity:
                  </label>
                  <input
                    type="number"
                    id="quantity"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-20 px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6">Product not found</div>
        )}
      </div>
    </div>
  )
}