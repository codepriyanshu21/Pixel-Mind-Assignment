'use client'
import { useQuery } from '@tanstack/react-query'
import { fetchCategories } from '@/services/api'
import { useStore } from '@/stores/useStore'

export default function SearchFilter() {
  const { searchQuery, selectedCategory, setSearchQuery, setSelectedCategory } = useStore()

  const { data: categories, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  })

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6 border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Search Input */}
        <div>
          <label
            htmlFor="search"
            className="block text-sm font-semibold text-gray-800 mb-2"
          >
            🔍 Search Products
          </label>
          <input
            type="text"
            id="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type product name..."
            className="w-full px-4 py-2.5 border text-black border-gray-300 rounded-xl 
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                       transition duration-200 ease-in-out placeholder-gray-400 outline-none"
          />
        </div>

        {/* Category Filter */}
        <div className='text-black'>
          <label
            htmlFor="category"
            className="block text-sm font-semibold text-gray-800 mb-2"
          >
            📂 Filter by Category
          </label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl 
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       transition duration-200 ease-in-out bg-white outline-none "
          >
            <option value="">All Categories</option>
            {isLoading ? (
              <option>Loading categories...</option>
            ) : (
              categories?.map((category) => (
                <option key={category} value={category} className='text-black'>
                  {category}
                </option>
              ))
            )}
          </select>
        </div>
      </div>
    </div>
  )
}
