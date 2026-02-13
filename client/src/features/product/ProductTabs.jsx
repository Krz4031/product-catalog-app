import { useState } from "react";
import { Star, ThumbsUp, Reply } from "lucide-react";

function ProductTabs({ data }) {
    const [activeTab, setActiveTab] = useState("description");
    const defaultReviews = [
        {
            reviewerName: "Nicolas Cage",
            date: "3 Days ago",
            rating: 5,
            comment: "The quality exceeded my expectations. Shipping was fast and the product was exactly as described.",
            initials: "N.C",
            color: "bg-[#1A4B8F]"
        },
        {
            reviewerName: "Scarlett Johansson",
            date: "1 Week ago",
            rating: 4,
            comment: "Very beautiful design and comfortable to use. The color is slightly different from the photo but still great!",
            initials: "S.J",
            color: "bg-[#8F1A4B]"
        },
        {
            reviewerName: "Robert Downey Jr.",
            date: "2 Weeks ago",
            rating: 5,
            comment: "I've tried many brands, but this one stands out. Worth every penny. I will definitely buy again.",
            initials: "R.D",
            color: "bg-[#1A8F4B]"
        }
    ];
    const reviewsToShow = data?.reviews?.length > 0 ? data.reviews : defaultReviews;

    return (
        <div className="mt-24">
            {/* Tab Headers */}
            <div className="flex border-b border-gray-100 mb-12 gap-12">
                {['description', 'reviews'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-5 text-lg font-black uppercase tracking-[0.2em] relative transition-all ${activeTab === tab ? "text-[#3E5677]" : "text-gray-300 hover:text-gray-400"
                            }`}
                    >
                        {tab}
                        {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#3E5677] rounded-full animate-fadeIn" />}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className=".min-h-[400px]">
                {activeTab === "description" ? (
                    <div className="max-w-4xl animate-fadeIn">
                        <h3 className="text-3xl font-black mb-8 text-[#1A1E26]">Product Description</h3>
                        <p className="text-gray-500 leading-relaxed text-xl mb-12">{data.description}</p>
                        <h4 className="text-xl font-bold mb-8 uppercase tracking-widest text-[#3E5677]">Key Benefits</h4>
                        <ul className="space-y-6">
                            {["Premium materials ensuring durability", "Modern ergonomic design", "Eco-friendly production process"].map((b, i) => (
                                <li key={i} className="flex items-center gap-5 text-gray-500 font-medium">
                                    <div className="w-6 h-6 rounded-full border-2 border-blue-400 flex items-center justify-center .flex-shrink-0">
                                        <div className="w-2 h-2 bg-blue-400 rounded-full" />
                                    </div>
                                    {b}
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : (
                    <div className="max-w-5xl animate-fadeIn">
                        <h3 className="text-3xl font-black mb-12 text-[#1A1E26]">Customers Feedback</h3>

                        {/* Rating Summary Card */}
                        <div className="flex flex-col md:flex-row gap-12 mb-20 bg-[#F8F9FA]/50 p-10 rounded-[3rem] border border-gray-50">
                            <div className="flex flex-col items-center justify-center bg-white p-12 rounded-[2.5rem] shadow-xl shadow-gray-200/50 .min-w-[240px]">
                                <span className="text-8xl font-black text-[#1A1E26]">{data.rating}</span>
                                <div className="flex text-orange-400 my-5">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={24} fill={i < Math.floor(data.rating) ? "currentColor" : "none"} />)}
                                </div>
                                <p className="text-gray-400 font-black uppercase tracking-widest text-xs">Overall Rating</p>
                            </div>

                            <div className="flex-1 space-y-5 justify-center flex flex-col">
                                {[
                                    { s: 5, p: '75%' }, { s: 4, p: '15%' }, { s: 3, p: '7%' }, { s: 2, p: '2%' }, { s: 1, p: '1%' }
                                ].map((row) => (
                                    <div key={row.s} className="flex items-center gap-6">
                                        <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-800 rounded-full" style={{ width: row.p }} />
                                        </div>
                                        <div className="flex text-orange-400 w-28">
                                            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < row.s ? "currentColor" : "none"} />)}
                                        </div>
                                        <span className="text-sm font-black text-[#1A1E26] w-10">{row.p}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Reviews List */}
                        <div className="space-y-16">
                            <h4 className="text-2xl font-black border-b border-gray-100 pb-6 uppercase tracking-widest">Customer Reviews</h4>
                            {reviewsToShow.map((rev, idx) => (
                                <div key={idx} className="flex gap-6 animate-fadeIn transition-all hover:translate-x-2">
                                    <div className={`w-14 h-14 ${rev.color || 'bg-gray-200'} rounded-full flex items-center justify-center text-white font-black text-xl shadow-lg shrink-0`}>
                                        {rev.initials || rev.reviewerName?.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-4 mb-2">
                                            <span className="font-black text-[#1A1E26]">{rev.reviewerName}</span>
                                            <span className="text-gray-400 text-xs font-bold uppercase tracking-tighter">
                                                {rev.date || new Date(rev.date).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <div className="flex text-orange-400 mb-4">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={14} fill={i < (rev.rating || 5) ? "currentColor" : "none"} />
                                            ))}
                                        </div>
                                        <p className="text-gray-500 leading-relaxed mb-6 text-base max-w-3xl font-medium">
                                            {rev.comment}
                                        </p>
                                        <div className="flex gap-8 text-gray-400 text-xs font-black uppercase tracking-[0.2em]">
                                            <button className="flex items-center gap-2 hover:text-black transition-colors">
                                                <ThumbsUp size={16} /> Helpful
                                            </button>
                                            <button className="flex items-center gap-2 text-orange-400 hover:text-orange-600 transition-colors">
                                                <Reply size={16} /> Reply
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ProductTabs;