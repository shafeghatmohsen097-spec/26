(() => {
  const frame = document.getElementById("engine-frame");
  const status = document.getElementById("frame-status");
  if (!frame || !status) return;
  frame.addEventListener("load", () => {
    status.textContent = "رابط موتور بارگذاری شد";
    status.classList.add("is-ready");
  });
  window.addEventListener("message", (event) => {
    if (!event.origin.includes("hf.space")) return;
    const data = event.data;
    if (typeof data === "string" && /error|failed/i.test(data)) {
      status.textContent = "موتور خطا گزارش کرد؛ نسخهٔ مستقل را باز کن";
      status.classList.remove("is-ready");
    }
  });
})();