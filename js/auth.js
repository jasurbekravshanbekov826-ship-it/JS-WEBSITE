const registerBtn = document.querySelector("#register-btn");
const registerModal = document.querySelector("#register-modal");
const overlay = document.querySelector("#overlay");
const registerForm = document.querySelector("#registerForm");

registerBtn.addEventListener("click", () => {
  registerModal.classList.remove("hidden");
  overlay.classList.remove("hidden");
});

function closeModal() {
  registerModal.classList.add("hidden");
  overlay.classList.add("hidden");
}

overlay.addEventListener("click", closeModal);

let userForm = {
  organizationName: "",
  email: "",
  login: "",
  password: "",
  centerName: "",
  firstName: "",
  lastName: "",
  phone: "",
};

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (
    registerForm.organizationName &&
    registerForm.email &&
    registerForm.login &&
    registerForm.password &&
    registerForm.centerName &&
    registerForm.firstName &&
    registerForm.lastName.value &&
    registerForm.phone.value
  ) {
    userForm.organizationName = registerForm.organizationName.value.trim();
    userForm.email = registerForm.email.value.trim();
    userForm.login = registerForm.login.value.trim();
    userForm.password = registerForm.password.value.trim();
    userForm.centerName = registerForm.centerName.value.trim();
    userForm.firstName = registerForm.firstName.value.trim();
    userForm.lastName = registerForm.lastName.value.trim();
    userForm.phone = registerForm.phone.value.trim();
    getProducts();
    closeModal();

    registerForm.reset();
  } else {
    console.log("error");
  }
});

async function getProducts() {
  try {
    let req = await fetch("https://api.talimplus.uz/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userForm),
    });
  } catch (err) {
    console.log(err);
  }
}

// --------------------------------
const overlay2 = document.querySelector("#overlay2");
const loginModal = document.querySelector("#login-modal");
const registerForm2 = document.querySelector("#registerForm2");
const loginBtn = document.querySelector("#loginBtn");

loginBtn.addEventListener("click", () => {
  overlay2.classList.remove("hidden");
  loginModal.classList.remove("hidden");
});

function closeModal2() {
  overlay2.classList.add("hidden");
  loginModal.classList.add("hidden");
}

overlay2.addEventListener("click", closeModal2);

let userForm2 = {
  email: "",
  password: "",
};

registerForm2.addEventListener("submit", (e) => {
  e.preventDefault();
  if (registerForm2.login2.value && registerForm2.password2.value) {
    userForm2.email = registerForm2.login2.value.trim();
    userForm2.password = registerForm2.password2.value.trim();
    getLogin();
    closeModal2();

    registerForm2.reset();

    Toastify({
      text: "Royhatdan muvaffaqiyatli otildi",
      duration: 3000,
      gravity: "top",
      position: "center",
      close: true,
      style: {
        background: "lime",
      },
    }).showToast();
  } else {
    console.log("error");
    Toastify({
      text: "Login yoki parol noto'g'ri!",
      duration: 2000,
      gravity: "top",
      position: "right",
      close: true,
      style: {
        background: "red",
      },
    }).showToast();
  }
});

async function getLogin() {
  try {
    let req = await fetch("https://api.talimplus.uz/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userForm2),
    });
  } catch (err) {
    console.log(err);
  }
}
