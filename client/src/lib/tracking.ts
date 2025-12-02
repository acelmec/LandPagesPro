// Device detection utility
export function detectDevice(userAgent: string): "mobile" | "desktop" | "tablet" {
  if (/mobile|android|iphone|ipod/i.test(userAgent)) return "mobile";
  if (/ipad|tablet/i.test(userAgent)) return "tablet";
  return "desktop";
}

// Track visit with device info
export async function trackVisit(affiliateLink: string, page: string) {
  try {
    const userAgent = navigator.userAgent;
    const device = detectDevice(userAgent);
    
    await fetch("/api/visits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        affiliateLink,
        page,
        userAgent: `${device} - ${userAgent}`,
        ipAddress: ""
      })
    });
  } catch (error) {
    console.error("Tracking error:", error);
  }
}
