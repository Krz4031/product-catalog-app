import { useState } from "react";
import { Star } from "lucide-react";

function WriteReview() {
    const [rating, setRating] = useState(5);

    return (
        <div className="mt-32 border-t border-gray-100 pt-24 max-w-4xl">
            <h3 className="text-4xl font-black text-[#1A1E26] mb-12 uppercase tracking-tighter">Write a Review</h3>
            <div className="space-y-10">
                <div>
                    <p className="font-black text-sm text-gray-400 mb-5 uppercase tracking-[0.2em]">How would you rate it?</p>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button key={star} onClick={() => setRating(star)} className="text-orange-400 hover:scale-120 transition-transform">
                                <Star size={32} fill={star <= rating ? "currentColor" : "none"} />
                            </button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <input type="text" placeholder="Review Title" className="w-full px-8 py-5 bg-gray-50 border-none rounded-2xl font-bold" />
                    <input type="text" placeholder="Display Name" className="w-full px-8 py-5 bg-gray-50 border-none rounded-2xl font-bold" />
                </div>
                <textarea rows="6" placeholder="Your experience..." className="w-full px-8 py-6 bg-gray-50 border-none rounded-[2.5rem] font-bold resize-none"></textarea>
                <button className="bg-[#1A1E26] text-white px-12 py-5 rounded-full font-black text-sm uppercase tracking-widest shadow-2xl hover:bg-[#3E5677] transition-all">Submit My Review</button>
            </div>
        </div>
    );
}
export default WriteReview;