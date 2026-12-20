document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
  });
});

const form = document.querySelector("#trade-form");
const toast = document.querySelector("#toast");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const title = data.get("title");
  const amount = Number(data.get("amount")).toLocaleString("vi-VN");
  toast.textContent = `Đã tạo giao dịch demo: ${title} - ${amount} đ`;
  toast.classList.add("show");
  form.reset();
  window.setTimeout(() => toast.classList.remove("show"), 4000);
});
