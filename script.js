const bannerList = document.querySelector(".banner ul");
const newItemInput = document.getElementById("new-item-input");
const addItemBtn = document.getElementById("add-item-btn");
const changeFontBtn = document.getElementById("change-font-btn");
const toggleBoldBtn = document.getElementById("toggle-bold-btn");

addItemBtn.addEventListener("click", () => {
    const newItemText = newItemInput.value;
    if (newItemText) {
        const newItem = document.createElement("li");
        newItem.textContent = newItemText;
        bannerList.appendChild(newItem);
        newItemInput.value = "";
    }
});

changeFontBtn.addEventListener("click", () => {
    // You can customize the available font families here
    const fontFamilies = ["Arial, sans-serif", "Courier New, monospace", "Georgia, serif"];
    const currentFontIndex = fontFamilies.indexOf(bannerList.style.fontFamily);
    const nextFontIndex = (currentFontIndex + 1) % fontFamilies.length;
    bannerList.style.fontFamily = fontFamilies[nextFontIndex];
});

toggleBoldBtn.addEventListener("click", () => {
    const isBold = bannerList.style.fontWeight === "bold";
    bannerList.style.fontWeight = isBold ? "normal" : "bold";
});