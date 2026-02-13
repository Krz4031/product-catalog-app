import { X, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../../features/cart/useCart";

function CartSidebar() {
    const { cartItems, isCartOpen, setIsCartOpen, cartTotal, removeFromCart } = useCart();

    return (
        /* - ปรับ container หลักให้เป็น h-fit (สูงตามเนื้อหา) 
           - ใช้ sticky และ top เพื่อให้เลื่อนตามตอน Scroll
        */
        <div
            className={`transition-all duration-500 ease-in-out ${isCartOpen ? ".w-[400px] opacity-100" : "w-0 opacity-0"
                } sticky top-28 h-fit mb-10`}
        >
            {isCartOpen && (
                <div className=".w-[400px] bg-white shadow-2xl .rounded-[2rem] border border-gray-100 overflow-hidden animate-fadeIn">
                    {/* Header */}
                    <div className="p-6 flex justify-between items-center border-b border-gray-50">
                        <h2 className="text-xl font-black uppercase tracking-tighter text-slate-900">
                            Shopping Bag
                        </h2>
                        <button
                            onClick={() => setIsCartOpen(false)}
                            className="p-2 hover:bg-gray-100 rounded-full cursor-pointer transition-colors"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    {/* Cart Content - จะยาวตามจำนวน Item */}
                    <div className="p-6 space-y-6">
                        {cartItems.length === 0 ? (
                            <div className="py-20 flex flex-col items-center justify-center text-gray-300">
                                <ShoppingBag size={64} className="mb-4 opacity-10" />
                                <p className="font-bold text-sm uppercase tracking-widest">Your bag is empty</p>
                            </div>
                        ) : (
                            <>
                                <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="flex gap-4 group">
                                            <div className="w-20 h-24 bg-slate-50 rounded-2xl overflow-hidden .flex-shrink-0 border border-gray-50">
                                                <img src={item.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt={item.title} />
                                            </div>
                                            <div className="flex-1 py-1">
                                                <h4 className="font-bold text-sm text-slate-800 line-clamp-1">{item.title}</h4>
                                                <p className="text-xs text-gray-400 mt-1 font-medium">Qty: {item.qty}</p>
                                                <p className="font-black text-slate-900 mt-2">${(item.price * item.qty).toFixed(2)}</p>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="self-center p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                {/* Summary & Checkout */}
                                <div className="pt-6 mt-4 border-t border-gray-50">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Total Amount</span>
                                        <span className="text-2xl font-black text-slate-900">${cartTotal.toFixed(2)}</span>
                                    </div>
                                    <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-blue-600 shadow-lg shadow-slate-200 transition-all cursor-pointer active:scale-95">
                                        CHECKOUT NOW
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default CartSidebar;