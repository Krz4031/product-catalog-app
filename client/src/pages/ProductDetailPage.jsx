import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById, getProducts } from "../api/products";
import { ChevronLeft } from "lucide-react";
import ProductInfo from "../features/product/ProductInfo";
import ProductTabs from "../features/product/ProductTabs";
import WriteReview from "../features/product/WriteReview";
import SimilarItems from "../features/product/SimilarItems";

function ProductDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [similarProducts, setSimilarProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                setLoading(true);
                const product = await getProductById(id);
                setData(product);

                const allRes = await getProducts();
                const filtered = allRes.products
                    .filter(p => p.category === product.category && p.id !== product.id)
                    .slice(0, 6);
                setSimilarProducts(filtered);
            } catch (err) { console.error(err); }
            finally { setLoading(false); }
        }
        load();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) return <div className="p-20 text-center animate-pulse text-gray-400 font-bold text-xl">Loading...</div>;
    if (!data) return <div className="p-20 text-center">Product not found</div>;

    return (
        <div className="p-6 md:p-12 animate-fadeIn max-w-7xl mx-auto bg-white min-h-screen">
            {/* --- Header: Back Button with Animation --- */}
            <button
                onClick={() => navigate(-1)}
                className="group flex items-center mb-10 transition-all duration-300 ease-in-out cursor-pointer"
            >
                {/* วงกลมล้อมรอบลูกศร */}
                <div className="p-2 rounded-full bg-gray-50 text-gray-400 group-hover:bg-[#1A1E26] group-hover:text-white group-hover:shadow-lg transition-all duration-300">
                    <ChevronLeft
                        size={20}
                        className="transform group-hover:-translate-x-1 transition-transform duration-300 ease-out"
                    />
                </div>

                {/* ตัวหนังสือ Back */}
                <span className="ml-3 font-black text-xs uppercase tracking-[0.2em] text-gray-400 group-hover:text-[#1A1E26] group-hover:translate-x-1 transition-all duration-300">
                    Back
                </span>

                {/* เส้นขีดด้านล่างตัวหนังสือ (Underline Animation) */}
                <div className="absolute mt-10 ml-12 w-0 .h-[2px] bg-[#1A1E26] group-hover:w-8 transition-all duration-500"></div>
            </button>

            <ProductInfo data={data} />
            <ProductTabs data={data} />
            <WriteReview />
            <SimilarItems products={similarProducts} />
        </div>
    );
}

export default ProductDetailPage;