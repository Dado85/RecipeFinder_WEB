import TimeAgo from "react-timeago";

const ReviewCard = ({ review }) => {
  return (
    <div className="border-b py-3">
      <div className="flex justify-between">
        <span className="font-semibold text-sm">{review.userId.name}</span>
        <span className="text-xs text-gray-500">
          <TimeAgo date={review.updatedAt || review.createdAt} />
        </span>
      </div>

      <div className="text-yellow-500 text-sm">⭐ {review.rating}</div>

      <p className="text-gray-700 text-sm mt-1">{review.reviews}</p>
    </div>
  );
};

export default ReviewCard;
