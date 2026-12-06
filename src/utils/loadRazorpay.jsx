// Loads Razorpay's checkout.js once, only when the user actually pays.
let loading = null;

export const loadRazorpay = () => {
  if (typeof window !== "undefined" && window.Razorpay) {
    return Promise.resolve(true);
  }

  if (!loading) {
    loading = new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => {
        loading = null; // allow a retry
        resolve(false);
      };
      document.body.appendChild(script);
    });
  }

  return loading;
};