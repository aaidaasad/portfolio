import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  getDatabase,
  ref,
  set
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDUh3Peo3kR4K0hoiOx5dxY3i0oTjMF5VQ",
  authDomain: "secondlook-5e82c.firebaseapp.com",
  projectId: "secondlook-5e82c",
  storageBucket: "secondlook-5e82c.firebasestorage.app",
  messagingSenderId: "1086058939037",
  appId: "1:1086058939037:web:ed9940e55fe9e4fdc2ca74",
  measurementId: "G-FP7YTFB5KQ",
  databaseURL: "https://secondlook-5e82c-default-rtdb.firebaseio.com/"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

window.toggleAuthDrawer = function () {
  const drawer = document.getElementById("authDrawer");
  if (drawer) drawer.classList.toggle("hidden");
};

window.signUp = function () {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email.toLowerCase().endsWith("@mail.utoronto.ca")) {
    alert("Only UTM student emails (@mail.utoronto.ca) are permitted.");
    return;
  }

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      return set(ref(db, "users/" + user.uid), { email: user.email });
    })
    .then(() => {
      alert("Account created successfully!");
      const drawer = document.getElementById("authDrawer");
      if (drawer) drawer.classList.add("hidden");
    })
    .catch((err) => alert(err.message));
};

window.logIn = function () {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      const drawer = document.getElementById("authDrawer");
      if (drawer) drawer.classList.add("hidden");
    })
    .catch((err) => alert(err.message));
};

window.logout = function () {
  signOut(auth);
};

onAuthStateChanged(auth, (user) => {
  const status = document.getElementById("userStatus");
  const logoutBtn = document.getElementById("logoutBtn");
  const toggleBtn = document.getElementById("authToggleBtn");
  const emailInput = document.getElementById("studentEmail");

  if (user) {
    if (!user.email.toLowerCase().endsWith("@mail.utoronto.ca")) {
      alert("Only UTM accounts (@mail.utoronto.ca) are allowed.");
      signOut(auth);
      if (status) status.textContent = "Not authorized";
      if (logoutBtn) logoutBtn.style.display = "none";
      window.currentUserEmail = "";
      return;
    }

    if (status) status.textContent = user.email;
    if (logoutBtn) logoutBtn.style.display = "inline-flex";
    if (toggleBtn) toggleBtn.style.display = "none";
    window.currentUserEmail = user.email;

    if (emailInput) {
      emailInput.value = user.email;
      emailInput.readOnly = true;
    }
  } else {
    if (status) status.textContent = "Guest View";
    if (logoutBtn) logoutBtn.style.display = "none";
    if (toggleBtn) toggleBtn.style.display = "inline-flex";
    window.currentUserEmail = "";

    if (emailInput) {
      emailInput.readOnly = false;
    }
  }
});
