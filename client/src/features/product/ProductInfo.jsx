import { useState } from "react";
import { Star, ShoppingBag, Truck, RotateCcw, Plus, Minus } from "lucide-react";
import { useCart } from "../cart/useCart";


function ProductInfo({ data }) {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
            <div className="rounded-[3rem] overflow-hidden bg-[#F8F9FA] flex items-center justify-center p-12 border border-gray-50">
                <img src={data.thumbnail} className="w-full h-auto object-contain .max-h-[500px] hover:scale-105 transition-transform duration-700" alt={data.title} />
            </div>
            <div className="flex flex-col justify-center">
                <h1 className="text-4xl md:text-6xl font-black text-[#1A1E26] mb-4 tracking-tight leading-tight">{data.title}</h1>
                <div className="flex items-center gap-4 mb-8">
                    <div className="flex text-orange-400">
                        {[...Array(5)].map((_, i) => <Star key={i} size={18} fill={i < Math.floor(data.rating) ? "currentColor" : "none"} />)}
                    </div>
                    <span className="text-gray-400 font-bold text-sm">({data.rating} Reviews)</span>
                </div>
                <div className="mb-12">
                    <span className="text-5xl font-black text-[#1A1E26]">${data.price}</span>
                    <p className="mt-6 text-gray-500 text-lg leading-relaxed max-w-md">{data.description}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mb-10">
                    <div className="flex items-center justify-between border-2 border-gray-100 rounded-2xl p-2 bg-white .min-w-[150px]">
                        <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-2 hover:bg-gray-50 rounded-xl"><Minus size={20} /></button>
                        <span className="font-black text-2xl">{quantity}</span>
                        <button onClick={() => setQuantity(q => q + 1)} className="p-2 hover:bg-gray-50 rounded-xl"><Plus size={20} /></button>
                    </div>
                    <button onClick={() => addToCart(data, quantity)} className="flex-1 bg-[#3E5677] text-white rounded-2xl font-black py-5 shadow-2xl hover:bg-[#1A1E26] transition-all flex items-center justify-center gap-3">
                        <ShoppingBag size={22} /> ADD TO CART
                    </button>
                </div>
                <div className="border-t border-gray-100 pt-10 grid grid-cols-2 gap-8">
                    <div className="flex items-center gap-4"><Truck size={20} className="text-[#3E5677]" /><span className="text-xs font-black uppercase tracking-wider text-gray-400">Free Delivery</span></div>
                    <div className="flex items-center gap-4"><RotateCcw size={20} className="text-[#3E5677]" /><span className="text-xs font-black uppercase tracking-wider text-gray-400">30 Days Return</span></div>
                </div>
            </div>
        </div>
    );
}
export default ProductInfo;