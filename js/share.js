// Share targets are plain links. Nothing is sent anywhere until the user
// taps one of them, and then only to the app they picked.

function shareText(title) {
  return title ? `Color photo hunt "${title}": open the link to see your color` : "Color photo hunt: open the link to see your color";
}

export function shareTargets(url, title) {
  const text = shareText(title);
  const subject = title ? `Color photo hunt: ${title}` : "Color photo hunt";

  return {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
    email: `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${text}\r\n\r\n${url}`)}`,
  };
}

// The system share sheet (mostly phones). Covers Signal, SMS, AirDrop & co.
export function canShareNatively() {
  return typeof navigator.share === "function";
}

export async function shareNatively(url, title) {
  try {
    await navigator.share({ title: title || "Color photo hunt", text: shareText(title), url });
  } catch (error) {
    // Closing the share sheet throws an AbortError, that's fine.
    if (error.name !== "AbortError") throw error;
  }
}

// Falls back to selecting the text when the clipboard API is not available
// (e.g. when the page is opened over plain http).
export async function copyToClipboard(text, input) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    input.select();
    return document.execCommand("copy");
  }
}
