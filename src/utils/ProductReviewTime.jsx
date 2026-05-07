import { useEffect, useState } from "react";

const useReviewRelativeTime = (date) => {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 10 * 1000); // update every 10 seconds for better granularity

    return () => clearInterval(interval);
  }, []);

  if (!date) return "";

  const parsedDate = new Date(date);
  if (isNaN(parsedDate)) return "";

  const diffInSeconds = Math.floor((now - parsedDate.getTime()) / 1000);

  // Show "just now" for first 10 seconds
  if (diffInSeconds < 10) return "just now";

  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });

  const divisions = [
    { amount: 60, name: "second" },
    { amount: 60, name: "minute" },
    { amount: 24, name: "hour" },
    { amount: 7, name: "day" },
    { amount: 4.34524, name: "week" },
    { amount: 12, name: "month" },
    { amount: Infinity, name: "year" },
  ];

  let duration = diffInSeconds;

  for (const division of divisions) {
    if (Math.abs(duration) < division.amount) {
      return rtf.format(-Math.round(duration), division.name); // negative for past time
    }
    duration /= division.amount;
  }
};

export default useReviewRelativeTime;

/* import { useEffect, useState } from "react";

export const useRelativeTime = (date) => {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 60 * 1000); // update every minute

    return () => clearInterval(interval);
  }, []);

  if (!date) return "";

  const parsedDate = new Date(date);
  if (isNaN(parsedDate)) return "";

  const diffInSeconds = Math.floor((parsedDate.getTime() - now) / 1000);

  // Show "just now" for first 10 seconds
  if (diffInSeconds < 10) return "just now";

  //
  const rtf = new Intl.RelativeTimeFormat(undefined, {
    numeric: "auto",
  });

  const divisions = [
    { amount: 60, name: "second" },
    { amount: 60, name: "minute" },
    { amount: 24, name: "hour" },
    { amount: 7, name: "day" },
    { amount: 4.34524, name: "week" },
    { amount: 12, name: "month" },
    { amount: Infinity, name: "year" },
  ];

  let duration = diffInSeconds;

  for (const division of divisions) {
    if (Math.abs(duration) < division.amount) {
      return rtf.format(-Math.round(duration), division.name); // negative for past time because we want "time ago" format
    }
    duration /= division.amount;
  }
}; */

/* const getRelativeTime = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);
  if (isNaN(parsedDate)) return "";

  const now = new Date();
  const diffInSeconds = Math.floor((parsedDate - now) / 1000);

  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });

  const divisions = [
    { amount: 60, name: "second" },
    { amount: 60, name: "minute" },
    { amount: 24, name: "hour" },
    { amount: 7, name: "day" },
    { amount: 4.34524, name: "week" },
    { amount: 12, name: "month" },
    { amount: Infinity, name: "year" },
  ];

  let duration = diffInSeconds;

  for (const division of divisions) {
    if (Math.abs(duration) < division.amount) {
      return rtf.format(Math.round(duration), division.name);
    }
    duration /= division.amount;
  }
}; */
