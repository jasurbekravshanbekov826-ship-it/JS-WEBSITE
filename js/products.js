let products = document.querySelector("#products");

async function getProducts() {
  try {
    let req = await fetch("https://fakestoreapi.com/products");
    let data = await req.json();
    data.forEach((mahsulot) => {
      let div = document.createElement("div");
      div.classList.add(
        "swiper-slide",
        "bg-blue-50",
        "p-4",
        "rounded",
        "flex",
        "flex-col",
        "gap-4",
      );
      div.innerHTML = `
  <img class="rounded w-[80%] h-[200px] object-fit-contain mx-auto" src="${mahsulot.image}" alt="">
  <h1 class="text-2xl text-blue-600 line-clamp-1 my-4">${mahsulot.title}</h1>
  <p class="line-clamp-2 my-4">${mahsulot.description}</p>
  <div>
    <p class="my-4">Price: ${mahsulot.price}$</p>
    <p class="my-4">Category: ${mahsulot.category}</p>
  </div>
   <button class="bg-blue-400 text-white rounded py-2 px-4">Buy Now</button>
`;
      products.appendChild(div);
    });
  } catch (err) {
    console.log(err);
  }
}
getProducts();

var swiper2 = new Swiper(".mySwiper2", {
  slidesPerView: 4,
  spaceBetween: 30,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// ------------------------------------------------
let dummyjson = document.querySelector("#dummyjson");
let limit = 30;
let skip = 0;
let pagination = document.querySelector("#pagination-items");
;



async function getApi() {
  try {
    let req = await fetch(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
    );
    let data = await req.json();
    console.log(data);

    for(let i = 1; i < 7; i++){
      pagination.innerHTML = `
            <button class="pagination-item rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm">1</button>
            <button class="pagination-item rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">2</button>
            <button class="pagination-item rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">3</button>
            <button class="pagination-item hidden sm:inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">4</button>
          `
    }

    makeProduct(data.products);
  } catch (err) {
    console.log(err);
  }
}
getApi();

function makeProduct(mahsulotlar) {
  mahsulotlar.forEach((item) => {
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
          <a class="block f-wull h-full" href="./pages/product-detail.html?id=${item.id}">
          <img src="${item?.thumbnail}" alt="Wireless Headphones" class="w-full h-full object-contain">
          </a>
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

    dummyjson.appendChild(article);
  });
}

