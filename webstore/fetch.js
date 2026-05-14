fetch("https://jsonplaceholder.typicode.com/invalid-url")

.then((res) => {

if (!res.ok) {

throw new Error("Request gagal");

}

return res.json();

})

.then((data) => console.log(data))

.catch((error) => console.error("Error:", error.message));