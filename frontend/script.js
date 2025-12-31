
fetch("http://localhost:5000/cars")
  .then(res => res.json())
  .then(data => {
    let div = document.getElementById("cars");
    data.forEach(car => {
      div.innerHTML += `<div class="card">
        <h3>${car.name}</h3>
        <p>${car.price}</p>
      </div>`;
    });
  });
