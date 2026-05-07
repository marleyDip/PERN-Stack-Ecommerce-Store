import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteReview, postReview } from "../../store/slices/productSlice";
import { Star } from "lucide-react";
import ReviewTime from "./ReviewTime";
import { useScroll } from "../../contexts/ScrollContext";

const ReviewsContainer = ({ product, productReviews }) => {
  // console.log("Product:", product);
  // console.log("Product Reviews:", productReviews);

  const { authUser } = useSelector((state) => state.auth);
  const { isPostingReview, isReviewDeleting } = useSelector(
    (state) => state.product,
  );

  const dispatch = useDispatch();
  const { scrollRef } = useScroll(); // use the SAME container ref
  const formRef = useRef(null); // local ref just to measure position

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [hover, setHover] = useState(0);
  const [touched, setTouched] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // ===========================
  // Find User's Existing Review
  // ===========================
  const userReview = productReviews?.find(
    (review) => review.reviewer?.user_id === authUser?.id,
  );
  // console.log("User's Review:", userReview);

  // ====================
  // Reset when no review
  // ====================
  useEffect(() => {
    if (!userReview) {
      setRating(0);
      setComment("");
      setIsEditing(false);
    }
  }, [userReview]);

  // ==========================
  // Check for Unchanged Review
  // ==========================
  const isUnchanged =
    userReview &&
    rating === userReview.rating &&
    comment === userReview.comment;
  // console.log("Is Unchanged Review:", isUnchanged);

  // ====================
  // Handle Review Submit
  // ====================
  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("rating", rating);
    data.append("comment", comment);

    try {
      await dispatch(
        postReview({ productId: product.id, review: data }),
      ).unwrap?.();

      // Reset after submit
      setIsEditing(false);
      setRating(0);
      setComment("");
      setTouched(false);
    } catch (error) {
      console.error(error);
    }
  };

  // ======================
  // Tooltip Message - IIFF
  // ======================
  const buttonTitle = (() => {
    if (isPostingReview) return "Submitting review...";
    if (rating === 0) return "Select a rating first";
    if ((touched && comment.trim() === "") || comment.trim() === "")
      return "Comment required";
    if (isUnchanged && isEditing) return "No changes made";
    return "";
  })();

  return (
    <>
      {authUser && (
        <form
          ref={formRef}
          onSubmit={handleReviewSubmit}
          className="mb-4 space-y-4"
        >
          <h4 className="text-lg font-semibold">
            {isEditing ? "Edit Your Review" : "Leave a Review"}
          </h4>

          {/* Rating */}
          <div className="flex items-center space-x-2">
            {Array.from({ length: 5 }, (_, i) => {
              const value = i + 1;

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setRating(value)}
                  onMouseEnter={() => setHover(value)}
                  onMouseLeave={() => setHover(0)}
                  className={`text-2xl transition-colors ${
                    value <= (hover || rating)
                      ? "text-amber-600 dark:text-yellow-400"
                      : "text-gray-600 dark:text-gray-300"
                  }`}
                >
                  <Star className="w-4 h-4" />
                </button>
              );
            })}
          </div>

          {/* Comment */}
          <div className="relative">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              onBlur={() => setTouched(true)}
              onInput={(e) => {
                e.target.style.height = "auto";
                e.target.style.height = `${e.target.scrollHeight}px`;
              }}
              rows={4}
              maxLength={500}
              placeholder="Write your review..."
              className={`w-full resize-none rounded-xl border bg-background/80 backdrop-blur px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all focus:outline-0 focus:ring-1 overflow-hidden ${
                touched && comment.trim() === ""
                  ? "border-destructive/70 focus:ring-destructive/60"
                  : "border-border focus:ring-primary/60 focus:border-primary"
              } animate-smooth`}
            />

            {/* Character Counter (ONLY when text exists) */}
            {comment.trim() !== "" && (
              <span className="pointer-events-none absolute bottom-3 right-3 text-xs font-semibold text-muted-foreground">
                {comment.length}/500
              </span>
            )}

            {touched && comment.trim() === "" && (
              <p className="text-xs font-semibold text-destructive dark:text-red-500">
                Comment cannot be empty
              </p>
            )}
          </div>

          {/* Submit */}
          <div title={buttonTitle} className="inline-block">
            <button
              type="submit"
              disabled={
                isPostingReview ||
                rating === 0 ||
                comment.trim() === "" ||
                (isEditing && isUnchanged)
              }
              className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPostingReview
                ? isEditing
                  ? "Updating..."
                  : "Submitting..."
                : isEditing
                  ? "Update Review"
                  : "Submit Review"}
            </button>
          </div>

          {/* Hint */}
          {userReview && !isEditing && (
            <p className="text-sm text-muted-foreground">
              You already reviewed this product. Click edit below to update.
            </p>
          )}
        </form>
      )}

      {/* ===== Reviews List ===== */}
      <h3 className="text-xl font-semibold text-foreground mb-6">
        Customer Review
      </h3>

      {productReviews?.length > 0 ? (
        <div className="space-y-4 sm:space-y-6">
          {productReviews.map((review) => (
            <div key={review.review_id} className="glass-card p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                {/* Avatar */}
                <img
                  src={
                    review.reviewer?.user_image?.url ?? "/avatar-holder.avif"
                  }
                  alt={review?.reviewer?.user_name}
                  className="w-12 h-12 rounded-full object-cover mx-auto sm:mx-0"
                />

                {/* Review Content */}
                <div className="flex-1 min-w-0">
                  {/* Name & Rating */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    {/* Name & Date */}
                    <div className="flex items-center sm:justify-start space-x-4 sm:space-x-8 min-w-0">
                      <h4 className="text-sm font-medium sm:text-base sm:font-semibold text-foreground truncate">
                        {review?.reviewer?.user_name ?? "Anonymous"}
                      </h4>

                      <span className="text-xs font-medium sm:text-sm sm:font-semibold text-muted-foreground">
                        <ReviewTime
                          createdAt={review.created_at}
                          updatedAt={review.updated_at}
                        />
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="flex shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? "text-amber-600 dark:text-yellow-400 fill-current"
                              : "text-gray-600 dark:text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Comment */}
                  <p className="text-muted-foreground text-sm font-semibold leading-relaxed break-words">
                    {review.comment}
                  </p>

                  {/* Edit & Delete Btn */}
                  {authUser?.id === review.reviewer?.user_id && (
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => {
                          setIsEditing(true);
                          setRating(review.rating);
                          setComment(review.comment);

                          // formRef.current?.scrollIntoView({
                          //   behavior: "smooth",
                          //   block: "start",
                          // });

                          setTimeout(() => {
                            if (!formRef.current || !scrollRef.current) return;

                            // distance from top of the scrollable container to the form
                            const scrollContainer = scrollRef.current;
                            const formEl = formRef.current;

                            const scrollContainerRect =
                              scrollContainer.getBoundingClientRect();
                            const formRect = formEl.getBoundingClientRect();

                            const scrollTo =
                              scrollContainer.scrollTop + // current scroll position
                              (formRect.top - scrollContainerRect.top) - // form position relative to container
                              80; // offset for navbar height

                            scrollContainer.scrollTo({
                              top: scrollTo,
                              behavior: "smooth",
                            });
                          }, 50);

                          // setTimeout(() => {
                          //   const formEl = formRef.current;
                          //   const scrollEl = scrollRef.current; // the h-[100dvh] container

                          //   if (formEl && scrollEl) {
                          //     const formTop =
                          //       formEl.getBoundingClientRect().top;
                          //     const containerTop =
                          //       scrollEl.getBoundingClientRect().top;
                          //     const offset =
                          //       formTop -
                          //       containerTop +
                          //       scrollEl.scrollTop -
                          //       80; // 80px = navbar height

                          //     scrollEl.scrollTo({
                          //       top: offset,
                          //       behavior: "smooth",
                          //     });
                          //   }
                          // }, 50);
                        }}
                        className="px-4 py-2 text-primary rounded-lg glass-card hover:glow-on-hover"
                      >
                        Edit Review
                      </button>

                      <button
                        onClick={() =>
                          dispatch(
                            deleteReview({
                              productId: product.id,
                              reviewId: review.review_id,
                            }),
                          )
                        }
                        className="px-4 py-2 flex items-center gap-2 rounded-lg glass-card hover:glow-on-hover text-destructive dark:text-rose-300"
                      >
                        {isReviewDeleting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            Deleting...
                          </>
                        ) : (
                          "Delete Review"
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center py-6 text-muted-foreground">
          No reviews yet. Be the first one to review this product.
        </p>
      )}
    </>
  );
};

export default ReviewsContainer;
