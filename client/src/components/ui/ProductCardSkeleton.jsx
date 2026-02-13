function ProductCardSkeleton() {
    return (
        <div className="border border-gray-100 rounded-2xl p-4 animate-pulse bg-white shadow-sm">
            {/* Product Image Area */}
            <div className="relative .aspect-[4/5] bg-gray-100 rounded-xl mb-4">
                {/* Heart Icon Skeleton */}
                <div className="absolute top-3 right-3 h-6 w-6 bg-gray-200 rounded-full" />
            </div>

            {/* Product Title & Price Row */}
            <div className="flex justify-between items-start mb-1">
                <div className="h-4 bg-gray-200 rounded w-24" /> {/* Brand/Name */}
                <div className="h-4 bg-gray-200 rounded w-16" /> {/* Price */}
            </div>

            {/* Subtitle (e.g., 5 types of shoes) */}
            <div className="h-3 bg-gray-100 rounded w-28 mb-3" />

            {/* Rating Stars Skeleton */}
            <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-3 w-3 bg-gray-200 rounded-full" />
                ))}
                <div className="h-3 bg-gray-100 rounded w-8 ml-1" />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
                <div className="h-9 bg-gray-200 rounded-lg flex-1" /> {/* Add to Cart */}
                <div className="h-9 border border-gray-100 rounded-lg flex-1" /> {/* Add Shortlist */}
            </div>
        </div>
    );
}

export default ProductCardSkeleton;