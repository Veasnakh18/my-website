const img = document.getElementById("for_picture_img");

const images = [
  "https://dlcdnrog.asus.com/rog/media/1461084809567.webp",
  "https://dlcdnwebimgs.asus.com/gain/52CE4B92-E837-4EE1-9245-4BA97955E3F8/fwebp",
  "https://www.eggoz.com/cdn/shop/articles/WhatsApp_Image_2024-09-07_at_5.05.44_PM.jpg?v=1725713796&width=1100",
];

let index = 0;

setInterval(() => {
  img.style.display = 0;

  setTimeout(() => {
    index = (index + 1) % images.length;
    img.src = images[index];
    img.style.display = 1;
  }, 300);
}, 3000);
// ------------------------------------
// const Box1 = document.getElementById("box1");
// const click = document.getElementById("click");

// Box1.addEventListener("mousemove", () => {
//   if (click.style.display === "") {
//     click.style.display = "block";
//   }
// });
// Box1.addEventListener("mouseleave", () => {
//   if (click.style.display === "block") {
//     click.style.display = "none";
//   }
// });
