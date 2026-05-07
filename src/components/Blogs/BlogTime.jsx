import useBlogRelativeTime from "../../utils/BlogTime";

const BlogTime = ({ createdAt, updatedAt }) => {
  const relativeTime = useBlogRelativeTime(createdAt, updatedAt);

  return (
    <p className="flex items-center gap-1 font-semibold">
      📅{" "}
      {createdAt === updatedAt ? (
        <span className="text-green-600">{relativeTime}</span>
      ) : (
        <span className="text-orange-600">{relativeTime}</span>
      )}
    </p>
  );
};

export default BlogTime;

/* const BlogMeta = ({ currentBlogDetails }) => {
  const relativeTime = useRelativeTime(
    currentBlogDetails.created_at,
    currentBlogDetails.updated_at
  );

  return (
    <p className="text-sm mt-2">
      {currentBlogDetails.created_at === currentBlogDetails.updated_at ? (
        <span className="text-green-600">{relativeTime}</span>
      ) : (
        <span className="text-orange-600">{relativeTime}</span>
      )}
    </p>
  );
};
*/

/* const BlogTime = ({ currentBlogDetails }) => {
  const relativeTime = useRelativeTime(
    currentBlogDetails.created_at,
    currentBlogDetails.updated_at
  );

  return <p className="text-sm font-medium">{relativeTime}</p>;
};

export default BlogTime; */
