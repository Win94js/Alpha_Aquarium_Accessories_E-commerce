const RatingStars = ({ value }) => {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);
  return (
    <div className="flex items-center gap-1 text-xs text-amber-400">
      {stars.map((star) => (
        <svg
          key={star}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={star <= Math.round(value) ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M12 2l2.9 6.2 6.8.6-5.1 4.4 1.6 6.8L12 16.8 5.8 20l1.6-6.8L2.3 8.8l6.8-.6L12 2z" />
        </svg>
      ))}
    </div>
  );
};

export default RatingStars;
