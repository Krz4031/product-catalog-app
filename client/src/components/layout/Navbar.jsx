import { useNavigate } from "react-router-dom";
import { ShoppingBag, Bell } from "lucide-react";
import { useCart } from "../../features/cart/useCart";

function Navbar({ isScrolled }) {
    const navigate = useNavigate();
    const { setIsCartOpen, cartCount } = useCart();

    return (
        <header
            className={`flex items-center justify-between px-6 md:px-12 fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "py-3 bg-white/90 shadow-sm" : "py-8 bg-white"
                }`}
        >
            <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
                <h1 className={`font-black italic tracking-tighter transition-all duration-500 ${isScrolled ? "text-xl" : "text-3xl"}`}>
                    PRODUCT <span className="text-[#3E5677]">CATALOG</span>
                </h1>
            </div>

            <div className="flex items-center space-x-4">
                <button
                    onClick={() => setIsCartOpen((prev) => !prev)}
                    className={`relative transition-all duration-500 bg-gray-50 rounded-full hover:bg-gray-100 cursor-pointer ${isScrolled ? "p-2" : "p-3"}`}
                >
                    <ShoppingBag size={isScrolled ? 18 : 22} />
                    {cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-[#3E5677] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                            {cartCount}
                        </span>
                    )}
                </button>
                <button className="p-2.5 bg-gray-50 rounded-full hover:bg-gray-100 hidden sm:block cursor-pointer">
                    <Bell size={20} />
                </button>
            </div>
        </header>
    );
}

export default Navbar;