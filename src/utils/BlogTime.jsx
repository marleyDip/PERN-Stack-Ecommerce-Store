import { useEffect, useState } from "react";

const pluralize = (value, unit) => {
  return `${value} ${unit}${value > 1 ? "s" : ""} ago`;
};

const useBlogRelativeTime = (createdAt, updatedAt) => {
  const [relative, setRelative] = useState("");

  const formatRelative = (dateString, label) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;

    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMinutes < 1) return `${label} just now`;
    if (diffMinutes < 60) return `${label} ${pluralize(diffMinutes, "minute")}`;
    if (diffHours < 24) return `${label} ${pluralize(diffHours, "hour")}`;
    if (diffDays < 7) return `${label} ${pluralize(diffDays, "day")}`;
    if (diffDays < 30)
      return `${label} ${pluralize(Math.floor(diffDays / 7), "week")}`;
    if (diffDays < 365)
      return `${label} ${pluralize(Math.floor(diffDays / 30), "month")}`;
    return `${label} ${pluralize(Math.floor(diffDays / 365), "year")}`;
  };

  useEffect(() => {
    const label = createdAt === updatedAt ? "Posted" : "Updated";
    const targetDate = createdAt === updatedAt ? createdAt : updatedAt;

    setRelative(formatRelative(targetDate, label));

    const interval = setInterval(() => {
      setRelative(formatRelative(targetDate, label));
    }, 60000); // update every minute

    return () => clearInterval(interval);
  }, [createdAt, updatedAt]);

  return relative;
};

export default useBlogRelativeTime;

/* const useRelativeTime = (createdAt, updatedAt) => {
  const [relative, setRelative] = useState("");

  const formatRelative = (dateString, label) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMinutes < 1) return `${label} just now`;
    if (diffMinutes < 60) return `${label} ${diffMinutes} min ago`;
    if (diffHours < 24) return `${label} ${diffHours} hr ago`;
    if (diffDays < 7) return `${label} ${diffDays} day(s) ago`;
    if (diffDays < 30)
      return `${label} ${Math.floor(diffDays / 7)} week(s) ago`;
    if (diffDays < 365)
      return `${label} ${Math.floor(diffDays / 30)} month(s) ago`;
    return `${label} ${Math.floor(diffDays / 365)} year(s) ago`;
  };

  useEffect(() => {
    const label = createdAt === updatedAt ? "Posted" : "Updated";
    const targetDate = createdAt === updatedAt ? createdAt : updatedAt;

    setRelative(formatRelative(targetDate, label));

    const interval = setInterval(() => {
      setRelative(formatRelative(targetDate, label));
    }, 60000); // update every minute

    return () => clearInterval(interval);
  }, [createdAt, updatedAt]);

  return relative;
}; */

/* const getRelativeTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Posted today";
  if (diffDays === 1) return "Posted yesterday";
  if (diffDays < 7) return `Posted ${diffDays} days ago`;
  if (diffDays < 30) return `Posted ${Math.floor(diffDays / 7)} week(s) ago`;
  if (diffDays < 365) return `Posted ${Math.floor(diffDays / 30)} month(s) ago`;
  return `Posted ${Math.floor(diffDays / 365)} year(s) ago`;
};

<p className="text-xs text-green-600 font-medium">
  {getRelativeTime(currentBlogDetails.created_at)}
</p>
*/

/* const pluralize = (value, unit) => {
  return `${value} ${unit}${value > 1 ? "s" : ""} ago`;
};

const getRelativeTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;

  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMinutes < 1) return "Posted just now";
  if (diffMinutes < 60) return `Posted ${pluralize(diffMinutes, "minute")}`;
  if (diffHours < 24) return `Posted ${pluralize(diffHours, "hour")}`;
  if (diffDays < 7) return `Posted ${pluralize(diffDays, "day")}`;
  if (diffDays < 30) return `Posted ${pluralize(Math.floor(diffDays / 7), "week")}`;
  if (diffDays < 365) return `Posted ${pluralize(Math.floor(diffDays / 30), "month")}`;
  return `Posted ${pluralize(Math.floor(diffDays / 365), "year")}`;
};
*/
