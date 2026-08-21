import React, { useState } from 'react';
import { X, Star, CheckCircle } from 'lucide-react';
import { Product, Review } from '../types';

interface ReviewModalProps {
  product: Product | null;
  onClose: () => void;
  onSubmitReview: (review: Review) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ product, onClose, onSubmitReview }) => {
  if (!product) return null;

  const [rating, setRating] = useState(5);
  const [author, setAuthor] = useState('');
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !title.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      author: author.trim(),
      rating,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      title: title.trim(),
      comment: comment.trim(),
      verified: true,
      helpfulCount: 0,
    };

    onSubmitReview(newReview);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3">
      <div className="bg-white text-gray-900 rounded-lg max-w-lg w-full p-6 shadow-2xl relative my-auto border border-gray-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3 mb-4">
          <h2 className="text-base font-bold text-gray-900">Create Verified Review</h2>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 text-gray-500 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Preview */}
        <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-200 mb-4">
          <img
            src={product.images[0]}
            alt={product.title}
            referrerPolicy="no-referrer"
            className="w-12 h-12 object-contain rounded border border-gray-200 bg-white p-1"
          />
          <h4 className="text-xs font-semibold text-gray-900 line-clamp-2">{product.title}</h4>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Overall Rating */}
          <div>
            <label className="block font-bold text-gray-800 mb-1">Overall Rating</label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 hover:scale-110 transition-transform cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-bold text-gray-800 mb-1">Your Name / Alias</label>
            <input
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g. Sarah J."
              className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#e77600]"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-800 mb-1">Review Headline / Summary</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What's most important to know?"
              className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#e77600]"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-800 mb-1">Written Review</label>
            <textarea
              required
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did you like or dislike? How did you use this product?"
              className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#e77600]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 font-bold px-6 py-2 rounded-full shadow-xs cursor-pointer"
            >
              Submit Review
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
