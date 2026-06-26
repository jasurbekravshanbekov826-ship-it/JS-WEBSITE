let list = document.querySelector("#list");
let form = document.querySelector("#form");
let todoValue = document.querySelector("#todoValue");
let malumot = document.querySelector("#malumot");
todoValue.focus();

list.innerHTML = JSON.parse(localStorage.getItem("royhat")) ? JSON.parse(localStorage.getItem("royhat")) : [];
console.log(list.childNodes);
if (list.childNodes.length > 0) {
  malumot.classList.add("hidden");
  list.classList.remove("hidden");
} else {
  malumot.classList.remove("hidden");
  list.classList.add("hidden");
}

function makeLi(malumot) {
  return `
   <p class="me-auto text-blue-800">${malumot}</p>
          <button onclick="editTodo(this)" class="change text-blue-400 bg-gray-100 p-2 rounded cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
              stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
            </svg>
          </button>
          <button onclick="deleteTodo(this)" class="delete text-red-500 bg-gray-100 p-2 rounded cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
              stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
            </svg>
          </button>
          <button onclick="checkTodo(this)" class="done text-green-400 bg-gray-100 p-2 rounded cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
              stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </button>
`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let inputVal = form.todoValue.value.trim();
  if (inputVal) {
    malumot.classList.add("hidden");
    list.classList.remove("hidden");
    let li = document.createElement("li");
    li.classList.add(
      "flex",
      "items-center",
      "justify-end",
      "gap-4",
      "bg-blue-100",
      "p-2",
      "rounded",
    );
    li.innerHTML = makeLi(inputVal);
    list.appendChild(li);
    localStorage.setItem("royhat", JSON.stringify(list.innerHTML));
  } else {
    document
      .querySelector("#error")
      .classList.replace("opacity-0", "opacity-100");
    setTimeout(() => {
      document
        .querySelector("#error")
        .classList.replace("opacity-100", "opacity-0");
    }, 2500);
  }

  form.reset();
});

function checkTodo(btn) {
  btn.parentElement.classList.replace("bg-blue-100", "bg-green-300");
  btn.parentElement.classList.add("opacity-50");
  localStorage.setItem("royhat", JSON.stringify(list.innerHTML));
}

function deleteTodo(btn) {
  btn.parentElement.classList.add("animate__animated", "animate__backOutDown");
  btn.parentElement.addEventListener("animationend", () => {
    btn.parentElement.remove();
    localStorage.setItem("royhat", JSON.stringify(list.innerHTML));
    if (list.childNodes.length == 0) {
      malumot.classList.remove("hidden");
      list.classList.add("hidden");
    }
  });
}

let overlay = document.querySelector(".overlay");
let modal = document.querySelector(".modal");
let closeIcon = document.querySelector(".close-icon");

let parentLi = "";

function editTodo(btn) {
  parentLi = btn.parentElement;
  console.log(btn.parentElement);

  overlay.classList.remove("hidden");
  modal.classList.remove("hidden");
}

closeIcon.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

function closeModal() {
  overlay.classList.add("hidden");
  modal.classList.add("hidden");
}

let form2 = document.querySelector("#form2");

form2.addEventListener("submit", (e) => {
  e.preventDefault();
  let val = form2.editValue.value.trim();
  if (val) {
    parentLi.innerHTML = makeLi(val);
    closeModal();
    localStorage.setItem("royhat", JSON.stringify(list.innerHTML));
  } else {
    document
      .querySelector("#error2")
      .classList.replace("opacity-0", "opacity-100");
    setTimeout(() => {
      document
        .querySelector("#error2")
        .classList.replace("opacity-100", "opacity-0");
    }, 2500);
  }

  form2.reset();
});
