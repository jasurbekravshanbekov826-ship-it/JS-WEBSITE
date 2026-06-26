let parent = document.querySelector("#parent");

fetch("https://dummyjson.com/products")
  .then((req) => {
    return req.json();
  })
  .then((data) => {
    makeProduct(data.products);
  });

function makeProduct(mahsulotlar) {
  mahsulotlar.forEach((item) => {
    console.log(item);

    let article = document.createElement("article");
    article.classList.add(
      "bg-white",
      "shadow",
      "rounded-lg",
      "overflow-hidden",
      "flex",
      "flex-col",
    );
    article.innerHTML = `
    <div class="h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
          <img src="${item.thumbnail}" alt="Wireless Headphones" class="w-full h-full object-contain">
        </div>
        <div class="p-4 flex-1 flex flex-col">
          <h3 class="text-lg font-semibold text-gray-800 mb-1 line-clamp-1">${item.title}</h3>
          <p class="text-sm text-gray-500 mb-3 flex-1 line-clamp-2">${item.description}</p>
          <div class="flex items-center justify-between mt-2">
            <div class="text-blue-600 font-bold">${item.price}</div>
            <div class="text-sm text-gray-600">⭐ ${item.rating}   ${item.stock}</div>
          </div>
          <button class="mt-3 bg-blue-500 hover:bg-blue-600 text-white text-sm py-2 rounded">Add to cart</button>
        </div>
    `;

    parent.appendChild(article);
  });
}
