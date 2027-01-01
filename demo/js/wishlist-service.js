// Bản localStorage. Sau này đổi ruột sang Firestore, giữ nguyên tên hàm.
const KEY = "wishlist";

export async function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

// country: { code, name, flag, region, capital?, population? }
export async function addToWishlist(country) {
  const list = await getWishlist();
  if (list.some(c => c.code === country.code)) return;
  localStorage.setItem(KEY, JSON.stringify([...list, country]));
}

export async function removeFromWishlist(code) {
  const list = (await getWishlist()).filter(c => c.code !== code);
  localStorage.setItem(KEY, JSON.stringify(list));
}