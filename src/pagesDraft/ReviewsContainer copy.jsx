import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteReview, postReview } from "../store/slices/productSlice";
import { Star } from "lucide-react";
import ReviewTime from "../components/Products/ReviewTime";
//import { fetchMyOrders } from "../../store/slices/orderSlice";

const ReviewsContainer = ({ product, productReviews }) => {
  // console.log("Product:", product);
  // console.log("Product Reviews:", productReviews);

  const { authUser } = useSelector((state) => state.auth);
  const { isPostingReview, isReviewDeleting } = useSelector(
    (state) => state.product
  );
  // const myOrders = useSelector((state) => state.order?.myOrders ?? []);
  // console.log("My Orders in ReviewsContainer:", myOrders);
  const dispatch = useDispatch();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [hover, setHover] = useState(0);
  const [touched, setTouched] = useState(false);

  // ===================
  // Fetch User's Orders
  // ===================
  // useEffect(() => {
  //   dispatch(fetchMyOrders());
  // }, [dispatch]);

  // =================================
  // Check if User has Ordered Product
  // =================================
  // const filterOrders = myOrders.map((order) =>
  //   order.order_items.map(
  //     (item) => item.product_id === product.id
  //     // item.product_id === product.id && order.order_status === "Delivered"
  //   )
  // );
  // console.log("Filtered Orders in ReviewsContainer:", filterOrders);

  //const isUserEligible = filterOrders.some((order) => order.includes(true));
  // console.log("Is User Eligible to Review:", isUserEligible);

  // =======================================================
  // Alternative approach, simpler
  // some() returns "true" immediately when a match is found
  // =======================================================
  // const hasOrderedProduct =
  //   Array.isArray(myOrders) &&
  //   myOrders.some((order) =>
  //     order.order_items?.some(
  //       (item) => item.product_id === product.id
  //       //item.product_id === product.id && order.order_status === "Delivered"
  //     )
  //   );
  // console.log("Has Ordered Product:", hasOrderedProduct);

  // ===========================
  // Find User's Existing Review
  // ===========================
  const userReview = productReviews?.find(
    (review) => review.reviewer?.user_id === authUser?.id
  );
  // console.log("User's Review:", userReview);

  // =========================
  // Populate Review Data
  // পর্যালোচনার ডেটা পূরণ করুন
  // =========================
  useEffect(() => {
    if (userReview) {
      setRating(userReview.rating);
      setComment(userReview.comment);
    } else {
      setRating(0);
      setComment("");
    }
  }, [userReview]);

  // ===========================
  //  Populate Review Data (Old)
  // ===========================
  // useEffect(() => {
  //   if (!isPostingReview && userReview) {
  //     setRating(userReview.rating);
  //     setComment(userReview.comment);
  //   }
  // }, [isPostingReview, userReview]);

  // ==========================
  // Check for Unchanged Review
  // ==========================
  const isUnchanged =
    userReview &&
    rating === userReview.rating &&
    comment === userReview.comment;
  // console.log("Is Unchanged Review:", isUnchanged);

  // ========================
  // Check if Updating Review
  // ========================
  const isUpdating = productReviews.some(
    (r) => r.reviewer?.user_id === authUser?.id
  );
  // console.log("Is Updating Review:", isUpdating);

  // ====================
  // Handle Review Submit
  // ====================
  const handleReviewSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("rating", rating);
    data.append("comment", comment);

    dispatch(postReview({ productId: product.id, review: data }));
  };

  // ==============================================
  // IIFE → Immediately Invoked Function Expression
  // ==============================================
  const buttonTitle = (() => {
    if (isPostingReview) return "Submitting review...";
    if (rating === 0) return "Select a rating first";
    if ((touched && comment.trim() === "") || comment.trim() === "")
      return "Comment required";
    if (isUnchanged) return "No changes made to your review";
    return "";
  })();

  return (
    <>
      {/*{authUser && isUserEligible && (*/}
      {/* {authUser && hasOrderedProduct && ( */}
      {authUser && (
        <form onSubmit={handleReviewSubmit} className="mb-4 space-y-4">
          <h4 className="text-lg font-semibold">Leave a Review</h4>
          {/* Ratings */}
          <div className="flex items-center space-x-2">
            {/* from(): This method creates a new array from an array-like object or an iterable object.
            -- It can take up to two arguments: the object to convert to an array, and a mapping function to apply to each element of the new array. */}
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
                  ✰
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

            {/* Validation Message */}
            {touched && comment.trim() === "" && (
              <p className="text-xs font-semibold text-destructive dark:text-red-500">
                Comment cannot be empty
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div title={buttonTitle} className="inline-block">
            <button
              type="submit"
              disabled={
                isPostingReview ||
                rating === 0 ||
                isUnchanged ||
                comment.trim() === ""
              }
              className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPostingReview
                ? isUpdating
                  ? "Updating..."
                  : "Submitting..."
                : isUpdating
                ? "Update Review"
                : "Submit Review"}

              {/* {isPostingReview
                ? userReview
                  ? "Updating..."
                  : "Submitting..."
                : userReview
                ? "Update Review"
                : "Submit Review"} */}
            </button>
          </div>
        </form>
      )}

      {/* All Review Details */}
      <h3 className="text-xl font-semibold text-foreground mb-6">
        Customer Review
      </h3>

      {productReviews && productReviews.length > 0 ? (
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
                  className="w-12 h-12 rounded-full mx-auto sm:mx-0 object-cover"
                />

                {/* Review Content */}
                <div className="flex-1 min-w-0">
                  {/* Name, Rating */}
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

                        {/* {new Date(
                          review.updated_at || review.created_at
                        ).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                        {review.updated_at && " • Edited"} */}
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="flex shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(review.rating)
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

                  {/* Delete Button */}
                  {authUser?.id === review.reviewer?.user_id && (
                    <div className="mt-4">
                      <button
                        onClick={() =>
                          dispatch(
                            deleteReview({
                              productId: product.id,
                              reviewId: review.review_id,
                            })
                          )
                        }
                        className="px-4 py-2 flex items-center gap-2 rounded-lg glass-card hover:glow-on-hover text-destructive dark:text-pink-400 hover:text-destructive-foreground dark:hover:text-destructive-foreground"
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
        <p className="text-muted-foreground text-center py-6">
          No reviews yet. Be the first one to review this product.
        </p>
      )}
    </>
  );
};

export default ReviewsContainer;

/* title={
    isUnchanged
      ? "You have not made any changes to your review"
      : touched
      ? "You must enter a comment"
      : isPostingReview
      ? "Review is being submitted"
      : rating === 0
      ? "Please select a rating first"
      : ""
  }

  ================================================
  1️⃣: Normal helper function (also good)
  const getButtonTitle = () => {
    if (isPostingReview) return "Submitting review...";
    if (rating === 0) return "Select a rating";
    if (touched && comment.trim() === "") return "Comment required";
    if (isUnchanged) return "No changes made";
    return "";
  };
  const buttonTitle = getButtonTitle();

  2️⃣: useMemo (only if expensive)
  const buttonTitle = useMemo(() => {
    if (isPostingReview) return "Submitting review...";
    if (rating === 0) return "Select a rating";
    if (touched && comment.trim() === "") return "Comment required";
    if (isUnchanged) return "No changes made";
    return "";
  }, [isPostingReview, rating, touched, comment, isUnchanged]);

  ⚠️ Overkill for simple logic.
*/

/* {[...Array(5)].map((_, i) => {
    return (
      <button
        key={i}
        type="button"
        onClick={() => setRating(i + 1)}
        className={`text-2xl ${
          i < rating ? "text-yellow-400" : "text-gray-300"
        }`}
      >
        ✰
      </button>
    );
  })}

  Array(5) → empty array with 5 slots
  ... spreads it into a real array so .map() works

  Result: [undefined, undefined, undefined, undefined, undefined]

2️⃣ Loop over stars
.map((_, i) => {
  _ → unused value
  i → index (0 to 4)
  Each index represents one star
*/

/* {authUser && (
      <form onSubmit={handleReviewSubmit} className="mb-4 space-y-4">
        <h4 className="text-lg font-semibold">Leave a Review</h4>

        // Ratings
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
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
              >
                ✰
              </button>
            );
          })}
        </div>

        // Comment
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          placeholder="Write your review..."
          className="w-full p-3 rounded-md border-border bg-background text-foreground"
        />

        // Submit Button
        <div
          title={
            isUnchanged
              ? "You have not made any changes to your review"
              : isPostingReview
              ? "Review is being submitted"
              : rating === 0
              ? "Please select a rating first"
              : ""
          }
          className="inline-block"
        >
          <button
            type="submit"
            disabled={isPostingReview || rating === 0 || isUnchanged}
            className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPostingReview ? "Submitting..." : "Submit Review"}
          </button>
        </div>

        {/* <button
          type="submit"
          disabled={rating === 0 || isPostingReview}
          className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:glow-on-hover animate-smooth disabled:opacity-50"
        >
          {isPostingReview ? "Submitting..." : "Submit Review"}
        </button>
      </form>
    )}


  ========================================================
  {productReviews && productReviews.length > 0 ? (
    <div className="space-y-6">
      {productReviews.map((review) => {
        // console.log("REVIEW DATA:", review);

        return (
          <div key={review.review_id} className="glass-card p-6">
            <div className="flex items-center space-x-4">
              // All Reviewer image
              <img
                src={
                  review.reviewer?.user_image?.url || "/avatar-holder.avif"
                }
                alt={review?.reviewer?.user_name}
                className="w-12 h-12 rounded-full text-foreground"
              />

              <div className="flex-1">
                // All Reviewer Name & Ratings
                <div className="flex items-center space-x-4 mb-2">
                  // Name
                  <h4 className="font-semibold text-foreground">
                    {review?.reviewer?.user_name || "Anonymous"}
                  </h4>

                  // Ratings
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(review.rating)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                // All Reviewer Comments
                <p className="text-muted-foreground mb-2">
                  {review.comment}
                </p>

                // Delete review when user id & reviewer id same
                {authUser?.id === review.reviewer?.user_id && (
                  <button
                    onClick={() =>
                      dispatch(
                        deleteReview({
                          productId: product.id,
                          reviewId: review.review_id,
                        })
                      )
                    }
                    className="my-6 p-3 space-x-3 w-fit flex items-center rounded-lg glass-card hover:glow-on-hover text-destructive dark:text-pink-400 dark:hover:text-destructive-foreground hover:text-destructive-foreground group"
                  >
                    {isReviewDeleting ? (
                      <>
                        <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        <span>Deleting Review...</span>
                      </>
                    ) : (
                      <span>Delete Review</span>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  ) : (
    <p className="text-muted-foreground">
      No reviews yet. Be the first one to review this product.
    </p>
  )}
*/

/* Comment
    <textarea
      value={comment}
      onChange={(e) => setComment(e.target.value)}
      rows={4}
      placeholder="Write your review..."
      className="w-full p-3 rounded-md border-border bg-background text-foreground"
    />

=================================
  Comment
  <div className="relative">
    <textarea
      value={comment}
      onChange={(e) => setComment(e.target.value)}
      rows={4}
      maxLength={500}
      placeholder="Write your review..."
      className="w-full resize-none rounded-xl border border-border/70 bg-background/80 backdrop-blur px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary transition-all animate-smooth"
    />

    <span className="absolute bottom-2.5 right-3 text-xs font-semibold text-muted-foreground">
      {comment.length}/500
    </span>
  </div>
*/
