import React from 'react';
import { Link } from 'react-router-dom';
import type { FeaturedReview } from '../types';
import StarRating from './StarRating';

interface ReviewHighlightCardProps {
  review: FeaturedReview;
}

const ReviewHighlightCard: React.FC<ReviewHighlightCardProps> = ({ review }) => {
  return (
    <div className="bg-gray-800 p-8 border-l-4 border-red-600 flex flex-col">
      <div className="flex items-center gap-4 mb-4">
        <Link to={`/product/${review.product.id}`}>
            <img src={review.product.images[0]} alt={review.product.name} className="w-16 h-16 object-cover rounded-md" />
        </Link>
        <div>
            <Link to={`/product/${review.product.id}`} className="font-bold text-white uppercase hover:text-red-500 transition-colors">
                {review.product.name}
            </Link>
            <StarRating rating={review.rating} />
        </div>
      </div>
      <p className="text-gray-300 italic flex-grow">"{review.comment}"</p>
      <div className="flex items-center mt-6">
        <p className="font-bold text-white">{review.author}</p>
      </div>
      {review.adminReply && (
        <div className="mt-4 bg-gray-900/50 border-l-4 border-red-600 p-4">
            <h6 className="font-bold text-sm uppercase text-red-500">Resposta da BNC Suplementos</h6>
            <p className="text-gray-300 text-sm mt-1">{review.adminReply.text}</p>
        </div>
      )}
    </div>
  );
};

export default ReviewHighlightCard;
