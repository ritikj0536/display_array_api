const output = document.getElementById("output");
const fetchBtn = document.getElementById("fetch-data");

// Utility function to render data as table
function displayTable(data, title) {
  output.innerHTML += `<h3>${title}</h3>`;
  const table = document.createElement("table");
  const keys = Object.keys(data[0]);

  // Header row
  const header = `<tr>${keys.map((key) => `<th>${key}</th>`).join("")}</tr>`;
  const rows = data
    .map(
      (item) =>
        `<tr>${keys.map((key) => `<td>${item[key]}</td>`).join("")}</tr>`
    )
    .join("");

  table.innerHTML = header + rows;
  output.appendChild(table);
}

// 1️.) API 1: Posts
function promiseAPI1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/posts")
        .then((res) => res.json())
        .then((data) => {
          displayTable(data.posts.slice(0, 5), "Posts Data");
          resolve("API 1 done");
        })
        .catch((err) => reject("API 1 failed: " + err));
    }, 1000);
  });
}

// 2️.) API 2: Products
function promiseAPI2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/products")
        .then((res) => res.json())
        .then((data) => {
          displayTable(data.products.slice(0, 5), "Products Data");
          resolve("API 2 done");
        })
        .catch((err) => reject("API 2 failed: " + err));
    }, 2000);
  });
}

// 3.)API 3: Todos
function promiseAPI3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/todos")
        .then((res) => res.json())
        .then((data) => {
          displayTable(data.todos.slice(0, 5), "Todos Data");
          resolve("API 3 done");
        })
        .catch((err) => reject("API 3 failed: " + err));
    }, 3000);
  });
}

// Chain all promises
fetchBtn.addEventListener("click", () => {
  output.innerHTML = "<h3>Fetching data...</h3>";

  promiseAPI1()
    .then(() => promiseAPI2())
    .then(() => promiseAPI3())
    .then(() => {
      output.innerHTML += "<h3>✅ All API data loaded successfully!</h3>";
    })
    .catch((err) => {
      output.innerHTML = `<p style="color:red;">${err}</p>`;
    });
});
