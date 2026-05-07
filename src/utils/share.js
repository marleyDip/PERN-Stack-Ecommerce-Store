// =======================
// Share Handlers FaceBook
// =======================
// export const shareOnFacebook = (url) => {
//   navigator.clipboard.writeText(url);
//   window.open(
//     `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
//     "_blank",
//     "width=600,height=400"
//   );
// };

const isMobileDevice = () =>
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

export const shareOnFacebook = async ({ title, text, url }) => {
  // Mobile → Native share
  if (isMobileDevice() && navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return;
    } catch (err) {
      console.log("Share cancelled", err);
    }
  }

  navigator.clipboard.writeText(url);

  // Desktop fallback → Facebook sharer
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    url,
  )}`;

  window.open(
    facebookUrl,
    "_blank",
    "width=600,height=400,noopener,noreferrer",
  );

  // // Desktop → Facebook share
  // window.open(
  //   `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  //   "_blank",
  //   "width=600,height=400,noopener,noreferrer"
  // );
};

// =======================
// Share Handlers WhatsApp
// =======================
// export const shareOnWhatsApp = (url, text = "") => {
//   const message = `${text} ${url}`;
//   window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
// };

export const shareOnWhatsApp = (url, text = "") => {
  const message = `${text}\n${url}`;

  // Mobile → open WhatsApp app
  if (/Android|iPhone|iPad/i.test(navigator.userAgent)) {
    window.location.href = `whatsapp://send?text=${encodeURIComponent(
      message,
    )}`;
  } else {
    // Desktop → WhatsApp Web
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
  }
};

// const handleNativeShare = async () => {
//   const shared = await nativeShare({
//     title: product.name,
//     price: product.price,
//     text: "Check out this product",
//     url: productUrl,
//   });

//   if (!shared) {
//     // fallback (example: open WhatsApp)
//     shareOnWhatsApp(productUrl, product.name);
//   }
// };
