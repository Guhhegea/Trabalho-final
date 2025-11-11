// =======================
// LISTA DE JOGOS
// =======================
const games = [
  // 🎯 Destaques (12 jogos)
  { title: "Red Dead Redempiton 2", price: 299.90, img: "img/rdr2.jpg", link: "produto1.html" },
  { title: "Elden Ring", price: 275.50, img: "img/elden1.jpg", link: "produto2.html" },
  { title: "God Of War", price: 199.90, img: "img/god1.jpg", link: "produto3.html" },
  { title: "Grand Theft Auto V", price: 149.90, img: "img/gta1.jpg", link: "produto4.html" },
  { title: "Marvel Spider Man", price: 249.90, img: "img/spider1.jpg", link: "produto5.html" },
  { title: "Cyberpunk 2077", price: 199.90, img: "img/cyber1.jpg", link: "produto6.html" },
  { title: "The last of us", price: 249.90, img: "img/last1.jpg", link: "produto7.html" },
  { title: "Resident Evil Biohazard", price: 89.90, img: "img/re1.jpg", link: "produto8.html" },
  { title: "The Witcher 3", price: 129.90, img: "img/witcher1.jpg", link: "produto9.html" },
  { title: "Death Stranding", price: 159.90, img: "img/ds1.jpg", link: "produto10.html" },
  { title: "Black Myth Wukong", price: 249.90, img: "img/bw1.jpg", link: "produto11.html" },
  { title: "Ghost of Tsushima", price: 249.90, img: "img/gt1.jpg", link: "produto12.html" },

  // 💰 Promoções (4 jogos)
  { title: "Call of Duty Black ops 6", price: 339.90, oldPrice: 499.90, img: "img/bo1.jpg", link: "produto13.html" },
  { title: "F1 2024", price: 359.90, oldPrice: 499.90, img: "img/fm1.jpg", link: "produto14.html" },
  { title: "Lords of the fallen", price: 119.99, oldPrice: 250.99, img: "img/lf1.jpg", link: "produto15.html" },
  { title: "Residente evil 4 Remake", price: 84.50, oldPrice: 170.90, img: "img/rer1.jpg", link: "produto16.html" },

  // 🔥 Mais comprados (4 jogos)
  { title: "Sillent hill 2", price: 349.90, img: "img/sh1.jpg", link: "produto17.html" },
  { title: "Days Gone", price: 199.50, img: "img/dg1.jpg", link: "produto18.html" },
  { title: "Euro Truck Simulator 2", price: 61.90, img: "img/et1.jpg", link: "produto19.html" },
  { title: "Dead By daylight", price: 69.90, img: "img/dbd1.jpg", link: "produto20.html" }
];

// =======================
// FUNÇÕES DE RENDERIZAÇÃO
// =======================
const featuredGames = games.slice(0, 12);
const discountGames = games.filter(g => g.oldPrice);
const bestsellers = games.slice(16, 20);

function renderGames(list, containerId, showDiscount = false) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  list.forEach(game => {
    const col = document.createElement("div");
    col.className = "col-md-4 col-lg-3 mb-4";
    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${game.img}" class="card-img-top" alt="${game.title}">
        <div class="card-body text-center">
          <h5 class="card-title">${game.title}</h5>
          ${
            showDiscount
              ? `<p><span class="price">R$ ${game.price.toFixed(2)}</span><span class="old-price">R$ ${game.oldPrice.toFixed(2)}</span></p>`
              : `<p class="price">R$ ${game.price.toFixed(2)}</p>`
          }
          <a href="${game.link}" class="btn btn-warning btn-sm">Comprar</a>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

renderGames(featuredGames, "featured-games");
renderGames(discountGames, "discount-games", true);
renderGames(bestsellers, "bestsellers");

// =======================
// BARRA DE PESQUISA
// =======================
document.getElementById("search").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = games.filter(g => g.title.toLowerCase().includes(query));
  renderGames(filtered, "featured-games");
});

