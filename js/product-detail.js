let params = new URLSearchParams(window.location.search);
let id = params.get("id");

let prItem = document.querySelector("#pr-item");

let loading = document.querySelector("#loading");

async function getPr() {
  loading.classList.remove("hidden");
  try {
    let req = await fetch(`https://dummyjson.com/products/${id}`);
    let data = await req.json();
    console.log(data);
    makeProduct(data);
    loading.classList.add("hidden");
  } catch (err) {
    console.log(err);
  }
}
getPr();

let productImages = "";

function makeProduct(pr) {
  defaultImage = pr.thumbnail
  pr.images.forEach((image) => {
    productImages += `
            <img onclick="document.querySelector('#product-thumbnail').src = this.src" id="product-thumbnl" src="${image}" alt="Product image" class="h-[100px] w-[100px] bg-gray-200 rounded object-contain object-center" />
    `;
  });

  let div = document.createElement("div");
  div.innerHTML = `
  <a href="../index.html" class="bg-blue-500 text-white py-2 px-4 rounded text-1xl">BACK</a>
  <section class="my-10 rounded-3xl bg-white p-6 shadow-sm">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div class="lg:w-[420px]">
          <div class="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
            <img id="product-thumbnail" src="${pr.thumbnail}" alt="Product image" class="h-[420px] w-full object-contain object-center" />
          </div>
          <div id="pr-images" class="flex gap-4 mt-5">
          ${productImages}
          </div>
          <div id="product-images" class="mt-4 grid grid-cols-3 gap-3"></div>
        </div>
        <div class="flex-1 space-y-6">
          <div class="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <span id="product-category" class="inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">${pr.category}</span>
              <span id="availability-badge" class="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">${pr.availabilityStatus}</span>
            </div>
            <h1 id="product-title" class="mt-4 text-3xl font-semibold tracking-tight text-slate-900">${pr.title}</h1>
            <p id="product-brand" class="mt-2 text-sm uppercase tracking-[.24em] text-slate-500">Brand: ${pr.brand ? pr.brand : "NO BRAND"}</p>
            <div class="mt-6 flex flex-wrap items-center gap-4">
              <div class="rounded-3xl bg-slate-900 px-4 py-3 text-white shadow-sm">
                <span class="text-sm text-slate-200">Price</span>
                <div class="text-3xl font-semibold">$<span id="product-price">${pr.price}</span></div>
              </div>
              <div class="flex items-center gap-2 rounded-3xl bg-amber-100 px-4 py-3 text-amber-800">
                <span class="text-lg">★</span>
                <span id="product-rating" class="text-sm font-semibold">${pr.rating}</span>
              </div>
              <div class="rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
                Stock: <span id="product-stock">${pr.stock}</span>
              </div>
            </div>
            <p id="product-description" class="mt-6 text-slate-600 leading-7">${pr.description}</p>
            <div class="mt-6 grid gap-3 sm:grid-cols-2">
              <div class="rounded-3xl bg-white p-5 text-sm text-slate-700 shadow-sm">
                <p class="font-semibold text-slate-900">Warranty</p>
                <p id="warranty-info" class="mt-2">${pr.warrantyInformation}</p>
              </div>
              <div class="rounded-3xl bg-white p-5 text-sm text-slate-700 shadow-sm">
                <p class="font-semibold text-slate-900">Shipping</p>
                <p id="shipping-info" class="mt-2">${pr.shippingInformation}</p>
              </div>
            </div>
            <div class="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div class="flex items-center rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm">
                <button id="quantity-decrease" type="button" class="px-3 py-2 text-slate-600 hover:text-slate-900">-</button>
                <input id="quantity-input" type="number" min="1" value="1" class="w-16 border-none text-center text-lg font-semibold outline-none" />
                <button id="quantity-increase" type="button" class="px-3 py-2 text-slate-600 hover:text-slate-900">+</button>
              </div>
              <button id="add-to-cart" type="button" class="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">Add to cart</button>
            </div>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 class="text-xl font-semibold text-slate-900">Product details</h2>
              <dl class="mt-5 grid gap-4 text-sm text-slate-600">
                <div class="flex justify-between gap-4">
                  <dt class="font-medium text-slate-900">SKU</dt>
                  <dd id="product-sku">RCH45Q1A</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="font-medium text-slate-900">Weight</dt>
                  <dd id="product-weight">2 g</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="font-medium text-slate-900">Dimensions</dt>
                  <dd id="product-dimensions">23.17 × 14.43 × 28.01 mm</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="font-medium text-slate-900">Barcode</dt>
                  <dd id="product-barcode">9164035109868</dd>
                </div>
              </dl>
            </div>
            <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 class="text-xl font-semibold text-slate-900">Order info</h2>
              <ul class="mt-5 space-y-4 text-sm text-slate-600">
                <li>
                  <p class="font-medium text-slate-900">Minimum order</p>
                  <p id="minimum-order">24</p>
                </li>
                <li>
                  <p class="font-medium text-slate-900">Availability</p>
                  <p id="availability-status">Low Stock</p>
                </li>
                <li>
                  <p class="font-medium text-slate-900">Return policy</p>
                  <p id="return-policy">30 days return policy</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <div class="rounded-3xl bg-white p-6 shadow-sm">
        <div class="flex items-center justify-between gap-4">
          <h2 class="text-2xl font-semibold text-slate-900">Customer reviews</h2>
          <span id="review-count" class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">3 reviews</span>
        </div>
        <div id="review-list" class="mt-6 space-y-4">
          <article class="rounded-3xl border border-slate-200 p-5">
            <div class="flex items-center justify-between gap-3">
              <div>
                <p class="font-semibold text-slate-900">Scarlett Wright</p>
                <p class="text-sm text-slate-500">2024-05-23</p>
              </div>
              <div class="text-amber-500">★★★★★</div>
            </div>
            <p class="mt-4 text-slate-600">Very satisfied!</p>
          </article>
          <article class="rounded-3xl border border-slate-200 p-5">
            <div class="flex items-center justify-between gap-3">
              <div>
                <p class="font-semibold text-slate-900">John Doe</p>
                <p class="text-sm text-slate-500">2024-05-23</p>
              </div>
              <div class="text-amber-500">★★☆☆☆</div>
            </div>
            <p class="mt-4 text-slate-600">Very unhappy with my purchase!</p>
          </article>
        </div>
      </div>
      <aside class="rounded-3xl bg-white p-6 shadow-sm">
        <h2 class="text-2xl font-semibold text-slate-900">Product tags</h2>
        <div id="tag-list" class="mt-5 flex flex-wrap gap-2 text-sm">
          <span class="rounded-full bg-slate-100 px-3 py-1 text-slate-700">beauty</span>
          <span class="rounded-full bg-slate-100 px-3 py-1 text-slate-700">mascara</span>
        </div>
        <div class="mt-8 rounded-3xl bg-slate-50 p-5 text-sm text-slate-600">
          <h3 class="font-semibold text-slate-900">Extra details</h3>
          <p class="mt-3"><span class="font-medium text-slate-900">Warranty:</span> <span id="extra-warranty">1 month warranty</span></p>
          <p class="mt-3"><span class="font-medium text-slate-900">Shipping:</span> <span id="extra-shipping">Ships in 1 month</span></p>
          <p class="mt-3"><span class="font-medium text-slate-900">Status:</span> <span id="extra-availability">Low Stock</span></p>
        </div>
      </aside>
    </section>
`;

  prItem.appendChild(div);
}
