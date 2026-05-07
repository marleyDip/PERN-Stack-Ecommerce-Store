/**
 * Generate a Cloudinary download URL with custom filename
 * Auto-detects extension from the original URL
 *
 * @param {string} secureUrl - The original Cloudinary secure_url
 * @param {string} filename - Desired filename (without extension)
 * @returns {string} Download-ready Cloudinary URL
 */

/* function getDownloadUrl(secureUrl, filename) {
  if (!secureUrl) return null;

  // Extract extension from the URL (png, jpg, pdf, etc.)
  const match = secureUrl.match(/\.(\w+)(?:\?|$)/);
  const extension = match ? match[1] : "file"; // fallback if no extension

  // Insert fl_attachment transformation with custom filename
  const downloadUrl = secureUrl.replace(
    "/upload/",
    `/upload/fl_attachment:${filename}.${extension}/`,
  );

  return downloadUrl;
} */

function getDownloadUrl(secureUrl, filename) {
  if (!secureUrl) return null;

  // Insert fl_attachment with filename (no extension here)
  return secureUrl.replace("/upload/", `/upload/fl_attachment:${filename}/`);
}

export default getDownloadUrl;
