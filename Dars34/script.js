 // const p = document.createElement("p");

 // p.textContent = "Husan, Og'abek, Jamshid, Ziyovidin";

 // const ikkinchip = document.createElement("p")
 // ikkinchip.textContent = "2 chi";

// document.body.append(p);
// document.body.prepend(ikkinchip);

// const img = document.createElement("img");
// img.setAttribute("src", "https://i.pinimg.com/236x/cf/ff/fb/cffffb51dd5b6dd35153144db0c11607.jpg")
// document.body.append(img);

const container = document.querySelector("#news");

const news = [
  { title: "Kosmos", text: "Yangi raketa uchirildi", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT61YBdavTgqytO7-xgUvP9X3nav0xgKfqTn8k1a54bUg&s=10" },
  { title: "Texnologiya", text: "AI rivojlanmoqda", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_l-BhRbyzWYxGFyEVi5aToT77htgEfuXUWdpLQMNNsA&s=10" }
];

news.forEach(item => {
  const card = document.createElement("div");

  const img = document.createElement("img");
  img.setAttribute("src", item.image);

  const h3 = document.createElement("h3");
  h3.textContent = item.title;

  const p = document.createElement("p");
  p.textContent = item.text;

  card.append(img, h3, p); 
  container.append(card); 
});