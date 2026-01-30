export function calculateReadTime(text: string, wpm = 220) {
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wpm);
  return minutes;
}
