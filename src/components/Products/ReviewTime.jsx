import useReviewRelativeTime from "../../utils/ProductReviewTime";

const ReviewTime = ({ createdAt, updatedAt }) => {
  const timeAgo = useReviewRelativeTime(createdAt);

  // Compare timestamps
  // const isEdited = updatedAt && new Date(updatedAt) > new Date(createdAt);

  return (
    <span
      className="inline-flex items-center gap-1 sm:gap-2 text-xs font-medium sm:text-sm sm:font-semibold text-muted-foreground"
      title={new Date(createdAt).toLocaleString()}
    >
      {timeAgo}

      {updatedAt !== createdAt && (
        <>
          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60" />
          <span>Edited</span>
        </>
      )}

      {/*{isEdited && "• Edited"}*/}
    </span>
  );
};

export default ReviewTime;
