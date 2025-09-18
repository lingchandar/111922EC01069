
const STORAGE_KEY = "shortened_urls";


export function saveUrlMapping(mapping) {
  const urls = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  urls.push(mapping);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(urls));
}


export function getUrl(shortcode) {
  const urls = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  return urls.find(u => u.shortcode === shortcode);
}


export function incrementClicks(shortcode) {
  const urls = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  const updated = urls.map(u =>
    u.shortcode === shortcode ? { ...u, clicks: u.clicks + 1 } : u
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}


export function getAllUrls() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}