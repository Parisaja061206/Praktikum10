// const product = ["Laptop","Mouse","Keyboard"];

// const app =  document.getElementById("app");

// app.innerHTML = `
// <ul>
//   <li>${product[0]}</li>
//   <li>${product[1]}</li>
//   <li>${product[2]}</li>
// </ul>
// `;

// const product = ["Laptop","Mouse","Keyboard"];

// const app =  document.getElementById("app");

// const listHTML = product
    // .map(item => `<li>${item}</li>`)
    // .join("");

// app.innerHTML = `
// <ul>
//   ${listHTML}
// </ul>
// `;

const product = [
    { name: "Laptop", price: 1000000 },
    { name: "Mouse", price: 50000000 },
    { name: "Keyboard", price: 8000000 }
];

const app =  document.getElementById("app");

const listHTML = product
    .map(item => `
        <div>
            <h4>${item.name}</h4>
            <p>Harga: ${item.price}</p>
        </div>
    `)
    .join("");

app.innerHTML = listHTML;