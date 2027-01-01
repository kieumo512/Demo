import { getWishlist, addToWishlist, removeFromWishlist } from "./wishlist-service.js";

const listEl = document.querySelector("#list");
const countEl = document.querySelector("#count");
const emptyEl = document.querySelector("#empty");
const bannerEl = document.querySelector("#login-banner");
const loggedIn = false; // Đổi theo auth.js của Người 1

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function createCard(country) {
  const item = el("li", "col-12 col-sm-6 col-lg-3");
  const card = el("article", "country-card");

  const img = el("img");
  img.src = country.flag;
  img.alt = `Quốc kỳ ${country.name}`;

  const head = el("div", "card-head");
  const remove = el("button", "btn-remove", "🗑");
  remove.type = "button";
  remove.setAttribute("aria-label", `Xóa ${country.name}`);
  remove.addEventListener("click", async () => {
    await removeFromWishlist(country.code);
    render();
  });
  head.append(el("h2", "", country.name), remove);

  const detail = el("a", "btn-detail", "Xem chi tiết");
  detail.href = `country-detail.html?code=${encodeURIComponent(country.code)}`;

  card.append(
    img,
    head,
    el("p", "info", `Thủ đô: ${country.capital || "Chưa có"}`),
    el("p", "info", `Dân số: ${country.population?.toLocaleString("vi-VN") || "Chưa có"}`),
    el("span", "region", country.region),
    detail
  );
  item.append(card);
  return item;
}

async function render() {
  const list = await getWishlist(); //LẤY DANH SÁCH ĐÃ LƯU
  const isEmpty = list.length === 0; //KHÔNG CÓ NƯỚC NÀO
  countEl.textContent = `${list.length} quốc gia đã lưu`;
  countEl.hidden = isEmpty; //TRỐNG THÌ ẨN DÒNG ĐẾM
  emptyEl.hidden = !isEmpty; //TRỐNG THÌ HIỆN PHẦN TRÁI TIM
  bannerEl.hidden = isEmpty || loggedIn; // TRỐNG HOẶC ĐÃ ĐĂNG NHẬP THÌ ẨN BANNER
  listEl.replaceChildren(...list.map(createCard)); //MỖI NƯỚC TẠO MỘT THẺ
}

document.querySelector("#sample").addEventListener("click", async () => {
  const samples = [
    ["vn", "Việt Nam", "Châu Á", "Hà Nội"],
    ["jp", "Nhật Bản", "Châu Á", "Tokyo"],
    ["fr", "Pháp", "Châu Âu", "Paris"],
    ["br", "Brazil", "Châu Mỹ", "Brasília"]
  ];
  for (const [code, name, region, capital] of samples) {
    await addToWishlist({ code, name, region, capital, flag: `https://flagcdn.com/w320/${code}.png` });
  }
  render();
});

render();