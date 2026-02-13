import { Link } from "react-router-dom";
import { Star, Heart, ChevronLeft } from "lucide-react";

function SimilarItems({ products }) {
    return (
        <div className="mt-0 mb-20 border-t border-gray-100 pt-24">
            <div className="flex justify-between items-end mb-16">
                <div>
                    <h3 className="md:text-4xl font-black text-[#1A1E26] tracking-tighter mb-4">Similar Items</h3>
                    <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-[10px]">You Might Also Like</p>
                </div>
                <div className="flex gap-3">
                    <button className="p-4 border-2 border-gray-100 rounded-full hover:border-black transition-all"><ChevronLeft size={24} /></button>
                    <button className="p-4 border-2 border-gray-100 rounded-full hover:border-black transition-all rotate-180"><ChevronLeft size={24} /></button>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                {products.map((item) => (
                    <Link key={item.id} to={`/products/${item.id}`} className="group">
                        <div className="relative .aspect-[3/4] bg-[#F8F9FA] rounded-[2.5rem] overflow-hidden mb-6 group-hover:shadow-2xl transition-all duration-500">
                            <img src={item.thumbnail} className="w-full h-full object-cover group-hover:scale-115 transition duration-700" alt={item.title} />
                            <button className="absolute top-5 right-5 p-2.5 bg-white/90 rounded-full text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Heart size={18} /></button>
                        </div>
                        <h4 className="font-black text-sm text-[#1A1E26] line-clamp-1 mb-2 uppercase">{item.title}</h4>
                        <div className="flex justify-between items-center">
                            <p className="font-black text-xl text-[#1A1E26]">${item.price}</p>
                            <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded-lg">
                                <Star size={10} fill="#FB923C" stroke="#FB923C" />
                                <span className="text-[10px] font-black">{item.rating}</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div >
    );
}
export default SimilarItems;