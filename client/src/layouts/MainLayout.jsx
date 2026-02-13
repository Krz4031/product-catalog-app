import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { useCart } from "../features/cart/useCart";
import Navbar from "../components/layout/Navbar";
import CartSidebar from "../components/layout/CartSidebar";

function MainLayout() {
    const { isCartOpen } = useCart();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="bg-[#FBFCFD] min-h-screen font-sans text-[#1A1E26]">
            <Navbar isScrolled={isScrolled} />

            <div className={`transition-all duration-500 ${isScrolled ? "pt-24" : "pt-32"}`}>
                <div className="flex">
                    {/* MAIN CONTENT */}
                    <div className={`transition-all duration-300 ease-in-out flex justify-center ${isCartOpen ? "w-[calc(100%-400px)] pr-4" : "w-full"}`}>
                        <div className="w-full max-w-7xl">
                            <main><Outlet /></main>
                        </div>
                    </div>

                    {/* CART SIDEBAR */}
                    <CartSidebar />
                </div>
            </div>

            <footer className="py-12 text-center text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                © 2026 PRODUCT CATALOG BY KAWINNAT PIYAWATCHARANON.
            </footer>
        </div>
    );
}

export default MainLayout;