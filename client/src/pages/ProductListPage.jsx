import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api/products";
import { useCart } from "../features/cart/useCart";
import ProductCardSkeleton from "../components/ui/ProductCardSkeleton";
import { useDebounce } from "../hooks/useDebounce";
import { Search, ChevronDown } from "lucide-react";

function ProductListPage() {
    const { addToCart } = useCart();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");
    const [categories, setCategories] = useState(["All"]);

    const debouncedSearch = useDebounce(search, 300);

    useEffect(() => {
        async function fetchCats() {
            try {
                const res = await fetch("https://dummyjson.com/products/category-list");
                const catList = await res.json();
                setCategories(["All", ...catList.slice(0, 10)]);
            } catch (err) {
                console.error(err);
            }
        }
        fetchCats();
    }, []);

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);
                const res = await getProducts();
                setData(res);
            } catch (err) {
                console.log(err)
                setError("Failed to load products.");
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    const filteredProducts =
        data?.products?.filter((p) => {
            const matchCategory =
                activeCategory === "All" ||
                p.category.toLowerCase() === activeCategory.toLowerCase();

            const matchSearch = p.title
                .toLowerCase()
                .includes(debouncedSearch.toLowerCase());

            return matchCategory && matchSearch;
        }) || [];

    if (error)
        return (
            <div className="min-h-screen flex items-center justify-center text-red-500 font-bold">
                {error}
            </div>
        );

    return (
        <div className="px-4 sm:px-6 md:px-10 lg:px-16 py-10 bg-slate-50 min-h-screen">

            {/* ================= Banner ================= */}
            <div className="relative w-full rounded-3xl overflow-hidden mb-12 bg-purple-100 flex flex-col lg:flex-row items-center border-4 border-blue-400">

                <div className="z-10 p-8 lg:p-16 max-w-xl text-center lg:text-left">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-blue-900 mb-6 leading-tight italic">
                        PRODUCT CATALOG
                    </h2>

                    <button className="bg-slate-700 text-white px-8 py-3 rounded-full font-bold hover:bg-slate-800 transition-all">
                        Explore Now
                    </button>
                </div>

                <div className="w-full lg:w-1/2 h-60 sm:h-72 md:h-80">
                    <img
                        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800"
                        alt="banner"
                        className="w-full h-full object-contain"
                    />
                </div>
            </div>

            {/* ================= Filter & Search ================= */}
            <div className="flex flex-col lg:flex-row gap-6 lg:items-center lg:justify-between mb-10">

                {/* Categories */}
                <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold capitalize transition-all
                                ${activeCategory === cat
                                    ? "bg-slate-700 text-white"
                                    : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"
                                }`}
                        >
                            {cat.replace("-", " ")}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="relative w-full sm:w-80 mx-auto lg:mx-0">
                    <Search
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        size={18}
                    />
                    <input
                        type="text"
                        placeholder="Search product..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-12 pr-10 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-slate-200 text-sm font-semibold"
                    />
                    {search && (
                        <button
                            onClick={() => setSearch("")}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                        >
                            <ChevronDown size={14} className="rotate-45" />
                        </button>
                    )}
                </div>
            </div>

            {/* ================= Results ================= */}
            <div className="mb-6 text-center lg:text-left">
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
                    Showing {filteredProducts.length} results {search && `for "${search}"`}
                </p>
            </div>

            {/* ================= Grid ================= */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">

                {loading ? (
                    Array.from({ length: 8 }).map((_, i) => (
                        <ProductCardSkeleton key={i} />
                    ))
                ) : filteredProducts.length === 0 ? (
                    <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                        <Search size={40} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-lg font-bold text-gray-400">
                            No results found
                        </h3>
                        <button
                            onClick={() => {
                                setSearch("");
                                setActiveCategory("All");
                            }}
                            className="mt-6 text-slate-700 font-bold underline"
                        >
                            Reset filters
                        </button>
                    </div>
                ) : (
                    filteredProducts.map((p) => (
                        <div
                            key={p.id}
                            className="group bg-white rounded-3xl p-5 border border-gray-100 hover:shadow-xl transition-all duration-500"
                        >
                            <Link to={`/products/${p.id}`}>
                                <div className=".aspect-[4/5] mb-6 overflow-hidden rounded-2xl bg-slate-50">
                                    <img
                                        src={p.thumbnail}
                                        alt={p.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                    />
                                </div>

                                <h3 className="font-extrabold text-base sm:text-lg text-slate-900 line-clamp-1">
                                    {p.title}
                                </h3>

                                <p className="font-black text-slate-600 text-base sm:text-lg">
                                    ${p.price}
                                </p>
                            </Link>

                            <button
                                onClick={() => addToCart(p, 1)}
                                className="w-full mt-6 py-3 border border-gray-200 rounded-2xl font-bold text-xs hover:bg-slate-900 hover:text-white transition-all"
                            >
                                ADD TO CART
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default ProductListPage;
