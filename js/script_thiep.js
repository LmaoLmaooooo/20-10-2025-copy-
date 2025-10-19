const messages = [
  "Gửi {name} 💖 — Chúc bạn luôn rực rỡ, mạnh mẽ và hạnh phúc như đóa hoa giữa cuộc đời. Ngày 20/10 thật đặc biệt, mong bạn nhận được thật nhiều yêu thương và nụ cười 🌸✨",
  
  "Hế lu {name}  🌷, chúc bạn luôn được yêu thương, luôn tự tin và tỏa sáng theo cách của riêng mình. 20/10 thật vui vẻ và ngọt ngào nhé 💕",

  "Hôm nay là ngày tôn vinh những bông hoa xinh đẹp 💐 — nhưng có lẽ bông hoa đẹp nhất chính là bạn đó :> , chúc {name} luôn ngập tràn niềm vui, bình an và thành công trong mọi điều bạn làm 💖",

  "Chúc {name} không chỉ hôm nay mà mỗi ngày đều thật đáng yêu, rạng rỡ và tràn đầy năng lượng tích cực 💫🌺 — Happy 20/10!",

  "20/10 — Ngày đặc biệt để nói lời cảm ơn đến {name} 💐. Chúc bạn luôn được trân trọng, luôn xinh đẹp và luôn mỉm cười thật tươi nhé 💞",

  "20/10 vui vẻ ღNgày hôm nay không bông hoa nào đẹp hơn cậu đâu <3 Chúc {name} ngày nào cũng luôn tươi tắn, xinh đẹp và tràn đầy năng lượng, mong những điều tốt đẹp nhất sẽ đến với cậu💖!"
];


let receiverName = "";

function showEnvelope() {
  const nameInput = document.getElementById("nameInput");
  receiverName = nameInput.value.trim() || "bạn";

  const intro = document.getElementById("intro-screen");
  const card = document.getElementById("card-screen");

  // Hiệu ứng mờ dần intro
  intro.classList.add("fade-out");
  setTimeout(() => {
    intro.classList.add("hidden");
    card.classList.add("show");
  }, 1000); // delay 1 giây để mờ dần xong mới hiện thiệp
}


function openCard() {
  const envelope = document.getElementById("envelope");
  if (envelope.classList.contains("open")) return;

  const msgEl = document.getElementById("message");
  const titleEl = document.getElementById("title");
  const message = messages[Math.floor(Math.random() * messages.length)].replace("{name}", receiverName);

  envelope.classList.add("open");
  titleEl.textContent = `Gửi tặng ${receiverName} 💝`;

  // delay để khớp hiệu ứng mở
  setTimeout(() => {
    typeWriter(message, msgEl);
    for (let i = 0; i < 10; i++) createFlower();
    for (let i = 0; i < 8; i++) createSparkle(envelope);
  }, 1200);
}

function typeWriter(text, element) {
  element.textContent = "";
  let i = 0;

  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, 40);
    } else {
      // Khi chạy hết chữ -> hiển thị nút
      showButtons();
    }
  }

  typing();
}

function createFlower() {
  const flower = document.createElement("div");
  flower.classList.add("flower");
  flower.textContent = ["🌸","💖","🌹","💐","💞"][Math.floor(Math.random()*5)];
  flower.style.left = Math.random() * 100 + "vw";
  flower.style.animationDuration = 3 + Math.random() * 4 + "s";
  document.body.appendChild(flower);
  setTimeout(() => flower.remove(), 7000);
}

function createSparkle(parent) {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");
  sparkle.style.left = 50 + Math.random()*240 - 120 + "px";
  sparkle.style.top = 50 + Math.random()*160 - 80 + "px";
  parent.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1500);
}


function showButtons() {
  if (document.getElementById("gift-buttons")) return;

  const btnContainer = document.createElement("div");
  btnContainer.id = "gift-buttons";
  btnContainer.style.marginTop = "20px";
  btnContainer.style.display = "flex";
  btnContainer.style.justifyContent = "center";
  btnContainer.style.gap = "15px";
  btnContainer.style.opacity = "0";
  btnContainer.style.transition = "opacity 1s ease";

  const flowerBtn = document.createElement("button");
  flowerBtn.textContent = "💐 Nhận Hoa";
  flowerBtn.className = "gift-btn";
  flowerBtn.onclick = () => window.location.href = "flowers.html";

  const giftBtn = document.createElement("button");
  giftBtn.textContent = "🎁 Nhận Quà";
  giftBtn.className = "gift-btn";
  giftBtn.onclick = () => window.location.href = "gift.html";

  btnContainer.appendChild(flowerBtn);
  btnContainer.appendChild(giftBtn);

  // 👉 Thêm ngay bên dưới phong bì (trong card-screen)
  const cardScreen = document.getElementById("card-screen");
  cardScreen.appendChild(btnContainer);

  // Hiệu ứng fade-in nhẹ
  setTimeout(() => {
    btnContainer.style.opacity = "1";
  }, 100);
}
