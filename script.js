// =============== MAIN SCRIPT =================
document.addEventListener("DOMContentLoaded", () => {
  // =============== LIBRARIAN CREDENTIALS =================
  const LIBRARIAN = {
    username: "admin",
    password: "library123"
  };

  // =============== LOGIN HANDLER =====
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();

      if (username === LIBRARIAN.username && password === LIBRARIAN.password) {
        sessionStorage.setItem("loggedIn", "true");
        alert("Login successful! You can now use the Dashboard.")
        window.location.href = "dashboard.html";
      } else {
        alert("Invalid username or password!");
      }
    });
  }

  // =============== DASHBOARD ACCESS CHECK =================
  if (document.body.classList.contains("dashboard")) {
    if (sessionStorage.getItem("loggedIn") !== "true") {
      window.location.href = "login.html"; // redirect if not logged in
    }
  }

  // =============== LOGOUT HANDLER =================
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem("loggedIn");
      window.location.href = "login.html";
    });
  }

  // =============== BOOK MANAGEMENT =================
  let books = JSON.parse(localStorage.getItem("books")) || [
    { title: "JavaScript Basics", author: "John Doe", year: 2020, status: "available" },
    { title: "CSS Mastery", author: "Jane Smith", year: 2018, status: "checkedout" },
    { title: "HTML5 Guide", author: "Alice Brown", year: 2019, status: "available" }
  ];

  function saveBooks() {
    localStorage.setItem("books", JSON.stringify(books));
  }

  // =============== LIBRARIAN DASHBOARD TABLE =================
  const bookTable = document.querySelector("#bookTable tbody");
  if (bookTable) {
    function renderBooks() {
      bookTable.innerHTML = "";
      books.forEach((book, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${book.title}</td>
          <td>${book.author}</td>
          <td>${book.year}</td>
          <td class="${book.status}">${book.status}</td>
          <td>
            <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
            <button class="edit-btn" onclick="toggleStatus(${index})">Toggle Status</button>
          </td>
        `;
        bookTable.appendChild(row);
      });
    }

    // Initial render
    renderBooks();

    // Add Book Handler
    document.getElementById("bookForm").addEventListener("submit", (e) => {
      e.preventDefault();

      const title = document.getElementById("title").value.trim();
      const author = document.getElementById("author").value.trim();
      const year = document.getElementById("year").value.trim();
      const status = document.getElementById("status").value;

      if (title && author && year) {
        books.push({ title, author, year, status });
        saveBooks();
        renderBooks();
        e.target.reset();
      } else {
        alert("Please fill all fields!");
      }
    });

    // Make functions global for onclick
    window.deleteBook = (index) => {
      if (confirm("Are you sure you want to delete this book?")) {
        books.splice(index, 1);
        saveBooks();
        renderBooks();
      }
    };

    window.toggleStatus = (index) => {
      books[index].status =
        books[index].status === "available" ? "checkedout" : "available";
      saveBooks();
      renderBooks();
    };
  }

  // =============== STUDENT VIEW TABLE =================
  const studentBookTable = document.querySelector("#studentBookTable tbody");
  if (studentBookTable) {
    function renderStudentBooks() {
      studentBookTable.innerHTML = "";
      books.forEach((book) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${book.title}</td>
          <td>${book.author}</td>
          <td>${book.year}</td>
          <td class="${book.status}">${book.status}</td>
        `;
        studentBookTable.appendChild(row);
      });
    }
    renderStudentBooks();
  }
});
