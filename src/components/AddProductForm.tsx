'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const productSchema = z.object({
  title: z.string().min(1, 'Title is required').min(3, 'Title must be at least 3 characters'),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().min(1, 'Category is required'),
  image: z.string().url('Must be a valid URL'),
})

type ProductFormData = z.infer<typeof productSchema>

export default function AddProductForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
  })

  const onSubmit = async (data: ProductFormData) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Product added:', data)
    alert('Product added successfully! (This is a mock submission)')
    reset()
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      {/* Updated Heading */}
      <h2 className="text-2xl font-bold mb-6 text-blue-600">
        Add New Product
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-800">
            Product Title
          </label>
          <input
            {...register('title')}
            type="text"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 
                       rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 
                       focus:border-blue-500 text-gray-900 placeholder-gray-400"
            placeholder="Enter product title"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-800">
            Price
          </label>
          <input
            {...register('price', { valueAsNumber: true })}
            type="number"
            step="0.01"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 
                       rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 
                       focus:border-blue-500 text-gray-900 placeholder-gray-400"
            placeholder="Enter price"
          />
          {errors.price && (
            <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-800">
            Description
          </label>
          <textarea
            {...register('description')}
            rows={3}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 
                       rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 
                       focus:border-blue-500 text-gray-900 placeholder-gray-400"
            placeholder="Enter product description"
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-800">
            Category
          </label>
          <input
            {...register('category')}
            type="text"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 
                       rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 
                       focus:border-blue-500 text-gray-900 placeholder-gray-400"
            placeholder="Enter category"
          />
          {errors.category && (
            <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-800">
            Image URL
          </label>
          <input
            {...register('image')}
            type="url"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 
                       rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 
                       focus:border-blue-500 text-gray-900 placeholder-gray-400"
            placeholder="https://example.com/image.jpg"
          />
          {errors.image && (
            <p className="mt-1 text-sm text-red-600">{errors.image.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 
                     text-white font-semibold py-2 px-4 rounded transition-colors"
        >
          {isSubmitting ? 'Adding Product...' : 'Add Product'}
        </button>
      </form>
    </div>
  )
}
