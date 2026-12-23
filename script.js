/* ==========================================================================
   CẤU HÌNH DỮ LIỆU KỶ NIỆM & LÁ THƯ (SỬA TẠI ĐÂY RẤT DỄ DÀNG)
   --------------------------------------------------------------------------
   Cách thay ảnh thật:
   1. Tạo một thư mục tên `images/` nằm cùng cấp với `index.html`.
   2. Chép 8 tấm ảnh của hai bạn vào thư mục đó và đặt tên:
      anh-1.jpg, anh-2.jpg, anh-3.jpg, anh-4.jpg,
      anh-5.jpg, anh-6.jpg, anh-7.jpg, anh-8.jpg
      (Nếu dùng ảnh .png hoặc .webp, nhớ sửa đuôi file ở trường `src` bên dưới.)
   3. Nếu chưa có ảnh thật, trang web tự động hiển thị ảnh placeholder SVG
      màu đêm Giáng sinh ấm áp để không bị vỡ hình.
   ========================================================================== */

const MEMORIES = [
  {
    src: "images/anh-1.jpg",
    title: "Mỳ cay đầu tiên 🥵",
    date: "29/04/2026",
    message: "Ngày 29/4, hai đứa đi ăn mỳ cay cùng nhau. Lúc ấy mới quen chưa lâu nên ngồi đối diện nhau còn hơi ngại, cứ lặng lẽ chụp vội tấm Locket \"mỳ kayy 🥵\" rồi cầm đũa chờ đợi. Không ngờ cái cảm giác ngại ngùng hôm đó lại trở thành một trong những kỷ niệm dễ thương nhất năm 2026 của hai đứa.",
    wish: "Chúc hai đứa sẽ còn thật nhiều bữa ăn ngon cùng nhau nữa — từ mỳ cay đến đủ mọi món em bé thích — và dù có đi qua bao nhiêu mùa Giáng sinh, Bi vẫn luôn muốn ngồi đối diện như thế này.",
    aspect: "1:1",
    theme: ["#1a2b52", "#4e2a4a", "#f2b880"],
    symbol: "29·04"
  },
  {
    src: "images/anh-2.jpg",
    title: "Nắm tay khắp Sài Gòn",
    date: "02/08/2026",
    message: "Ngày 2/8, hai đứa dành trọn một ngày dạo khắp Sài Gòn. Chẳng cần lịch trình quá cầu kỳ, chỉ cần đứng cạnh nhau trên thang cuốn, nắm chặt tay và đi qua hết góc phố này đến trung tâm thương mại kia. Không còn cảm giác ngại ngùng như buổi ăn mỳ cay hồi tháng 4 nữa, lúc này chỉ thấy ở bên em bé thật sự bình yên và tự nhiên.",
    wish: "Chúc hai đứa sẽ luôn giữ chặt tay nhau như thế này, cùng đi thêm thật nhiều cung đường của Sài Gòn và cả những nơi xa hơn nữa trong năm mới.",
    aspect: "1:1",
    theme: ["#1b3a4b", "#3d5a80", "#ffd6a5"],
    symbol: "02·08"
  },
  {
    src: "images/anh-3.jpg",
    title: "Sau buổi đi bơi cùng nhau",
    date: "07/08/2026",
    message: "Ngày 7/8, hai đứa rủ nhau đi bơi. Tấm selfie dính đầy tim này được chụp lúc tóc còn hơi ẩm, Bi thì tựa đầu lên vai em bé nghỉ ngơi một chút sau khi bơi mệt. Chỉ là một khoảnh khắc bình thường thôi nhưng nhìn vào vẫn thấy rõ sự gần gũi và dễ thương của hai đứa.",
    wish: "Chúc em bé luôn rạng rỡ và vui vẻ như trong tấm ảnh này. Mong hai đứa sẽ còn thật nhiều buổi đi chơi, đi bơi và lưu giữ thêm vô vàn khoảnh khắc tựa vai bình yên như vậy.",
    aspect: "4:5",
    theme: ["#2b2d57", "#8d5b6c", "#ffe0b2"],
    symbol: "07·08"
  },
  {
    src: "images/anh-5.jpg",
    title: "Buổi tối ở công viên",
    date: "14/09/2026",
    message: "Tối 14/9, hai đứa rủ nhau ra công viên ngồi hóng gió và chơi cùng nhau. Chẳng có ánh đèn lung linh hay góc chụp cầu kỳ, chỉ có hai đôi dép quen thuộc đặt cạnh nhau trên nền gạch, đôi vòng tay bạc và hai bàn tay đan chặt vào nhau dưới ánh đèn flash. Ở bên em bé, dù chỉ là một buổi tối ngồi công viên bình thường cũng đủ khiến Bi thấy ấm áp.",
    wish: "Chúc hai đứa sẽ mãi giữ được sự giản dị và bình yên như tối hôm đó — cứ ngồi cạnh nhau, đan tay vào nhau và sẻ chia mọi chuyện vui buồn trong cuộc sống.",
    aspect: "4:5",
    theme: ["#13333b", "#2a5d67", "#f4d35e"],
    symbol: "14·09"
  },
  {
    src: "images/anh-6.jpg",
    title: "Chiều bún bò nóng hổi",
    date: "27/10/2026",
    message: "Chiều 27/10 lúc 17:38, hai đứa lại dắt nhau đi ăn bún bò trên cái bàn inox quen thuộc. Hai tô đầy ắp thịt với hành nóng hổi, còn bàn tay xinh xắn đeo nhẫn của em bé thì ló vào góc ảnh làm dấu dễ thương. So với hồi ăn mỳ cay tháng 4 còn ngại ngùng, giờ cứ đi ăn cùng nhau là thấy thân quen và ấm áp như một thói quen không thể thiếu.",
    wish: "Chúc hai đứa sẽ luôn có thật nhiều buổi chiều đi ăn no căng bụng như thế này — ăn hết từ quán quen đến quán lạ — và luôn thấy vui vẻ, bình yên mỗi khi ngồi cạnh nhau.",
    aspect: "1:1",
    theme: ["#1e2a4a", "#4a4e69", "#f2cc8f"],
    symbol: "27·10"
  },
  {
    src: "images/anh-8.jpg",
    title: "Món quà đầu tiên tặng em bé 🐼🐻",
    date: "26/08/2026",
    message: "Cặp móc khóa gấu đôi Bubu & Dudu — món quà đầu tiên Bi dành tặng em bé, trên người mỗi bé gấu còn đeo thêm một chiếc túi nhỏ in hình của bé kia. Hai đứa chụp ảnh khoe lên Locket ghép cạnh nhau dễ thương hết nấc, để dù ở đâu thì trong túi Bi cũng có em bé và ngược lại.",
    wish: "Chúc hai đứa sẽ luôn gắn bó và mang theo hình bóng của nhau đi khắp mọi nơi giống như cặp móc khóa nhỏ xinh này — món quà đầu tiên mở đầu cho thật nhiều điều ngọt ngào phía sau.",
    aspect: "1:1",
    theme: ["#2b1224", "#6e2133", "#ffd477"],
    symbol: "26·08"
  },
  {
    src: "images/anh-9.jpg",
    title: "Lần đầu nắm tay nhau 💕",
    date: "29/04/2026",
    message: "Tối 29/4 lúc 21:18 — ngay sau buổi đi ăn mỳ cay còn ngại ngùng ban nãy — là lần đầu tiên hai đứa nắm tay nhau. Chiếc vòng dây đỏ xinh xắn trên cổ tay em bé, hai bàn tay còn hơi rụt rè đan vào nhau dưới ánh đèn tối, và dấu tim nhỏ bên dưới tấm Locket. Khoảnh khắc giản dị ấy lại là khởi đầu cho mọi cái nắm tay thật chặt về sau.",
    wish: "Cảm ơn em bé vì đã để Bi nắm tay từ tối hôm đó. Chúc cho hai bàn tay này sẽ luôn nắm chặt lấy nhau qua thật nhiều mùa Giáng sinh nữa, đi qua hết những ngày bình yên lẫn những ngày khó khăn.",
    aspect: "1:1",
    theme: ["#2a1b24", "#6d3b47", "#ffcf99"],
    symbol: "29·04"
  }
];

const SPECIAL_LETTER = {
  badge: "Món quà nhỏ trong ngôi sao",
  title: "Giáng Sinh Đầu Tiên",
  date: "25 tháng 12, 2026 • 306 ngày bên nhau",
  photo: "images/star-photo.jpg",
  salutation: "Gửi em bé của Bi,",
  paragraphs: [
    "Nếu ai hỏi Bi điều tuyệt vời nhất xảy ra trong năm 2026 là gì, chắc chẳng cần nghĩ lâu mà trả lời ngay: đó là ngày 22/02/2026 — ngày hai đứa mình bắt đầu câu chuyện của riêng nhau.",
    "Tính đến mùa Giáng sinh năm nay đã là hơn 10 tháng, đúng 306 ngày hai đứa đồng hành. Chưa phải một quãng đường quá dài, nhưng từng buổi hẹn, từng câu chuyện tối muộn, từng lần cười đến quên cả thời gian… tất cả đều đã trở thành những ký ức Bi trân quý nhất.",
    "Cảm ơn em bé đã đến, đã dịu dàng, chân thành và làm cho một năm bình thường trở nên ấm áp đến thế. Ở cạnh em bé, Bi học được cách sống chậm lại, lắng nghe nhiều hơn và mong muốn cố gắng hơn mỗi ngày vì tương lai của hai đứa.",
    "Giáng sinh đầu tiên này, Bi không mong gì lớn lao. Chỉ chúc em bé luôn bình an, khỏe mạnh, cười nhiều hơn và luôn cảm thấy được yêu thương trọn vẹn. Chúc chúng mình bước qua năm mới vẫn giữ nguyên sự trân trọng và ấm áp như những ngày đầu tiên."
  ],
  closing: "Thương em bé thật nhiều,",
  signature: "Bi ❤",
  ps: "Tái bút: Cảm ơn em bé vì đã mở ngôi sao này. Dù ngoài kia có lạnh thế nào, mùa đông năm nay Bi đã có em bé."
};

/* ==========================================================================
   PHẦN 1: TẠO ẢNH PLACEHOLDER SVG (KHI CHƯA CÓ FILE TRONG thư mục images/)
   ========================================================================== */
function createPlaceholderDataUri(memory, index) {
  const [c1, c2, accent] = memory.theme || ["#18294a", "#4f2c48", "#ffd477"];
  const safeTitle = String(memory.title).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const safeDate = String(memory.date || "").replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const safeSymbol = String(memory.symbol || "✦").replace(/&/g, "&amp;").replace(/</g, "&lt;");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
      <defs>
        <linearGradient id="g${index}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="68%" stop-color="${c2}" />
          <stop offset="100%" stop-color="#0b1021" />
        </linearGradient>
        <radialGradient id="glow${index}" cx="50%" cy="38%" r="48%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.34" />
          <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#g${index})" />
      <circle cx="200" cy="195" r="170" fill="url(#glow${index})" />
      <circle cx="72" cy="86" r="2.2" fill="#fff" opacity="0.7" />
      <circle cx="322" cy="112" r="2.8" fill="#fff" opacity="0.6" />
      <circle cx="112" cy="144" r="1.7" fill="#fff" opacity="0.55" />
      <circle cx="294" cy="70" r="1.6" fill="#ffe8b8" opacity="0.8" />
      <circle cx="340" cy="240" r="2" fill="#fff" opacity="0.45" />
      <circle cx="58" cy="285" r="2.4" fill="#ffe8b8" opacity="0.5" />
      <circle cx="200" cy="195" r="64" fill="none" stroke="${accent}" stroke-opacity="0.5" stroke-width="1.6" stroke-dasharray="5 6" />
      <text x="200" y="210" text-anchor="middle" fill="${accent}" font-size="44" font-family="Georgia, serif">${safeSymbol}</text>
      <text x="200" y="346" text-anchor="middle" fill="#fff6e6" font-size="24" font-family="Georgia, serif" font-weight="bold">${safeTitle}</text>
      <text x="200" y="378" text-anchor="middle" fill="#f5dfb6" font-size="15" font-family="Arial, sans-serif" opacity="0.88">${safeDate}</text>
      <text x="200" y="454" text-anchor="middle" fill="#ffffff" font-size="12" font-family="Arial, sans-serif" opacity="0.52">Thay ảnh: images/anh-${index + 1}.jpg</text>
    </svg>
  `.trim();

  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

/* ==========================================================================
   PHẦN 2: BẦU TRỜI ĐÊM, SAO LẤP LÁNH & TUYẾT RƠI (HTML5 CANVAS 60FPS)
   ========================================================================== */
function initSkyCanvas() {
  const canvas = document.getElementById("sky-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars = [];
  let snowflakes = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const starCount = Math.min(95, Math.max(48, Math.round((width * height) / 7200)));
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.82,
      r: Math.random() * 1.45 + 0.45,
      baseAlpha: Math.random() * 0.55 + 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.018 + 0.008
    }));

    const snowCount = Math.min(68, Math.max(32, Math.round(width / 12)));
    snowflakes = Array.from({ length: snowCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.8,
      vy: Math.random() * 0.72 + 0.32,
      vx: Math.random() * 0.32 - 0.16,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.018 + 0.008,
      alpha: Math.random() * 0.55 + 0.28
    }));
  }

  let time = 0;
  function tick() {
    time += 1;
    ctx.clearRect(0, 0, width, height);

    // Vẽ sao lấp lánh
    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      const twinkle = 0.5 + 0.5 * Math.sin(time * s.speed + s.phase);
      const alpha = s.baseAlpha * (0.45 + 0.55 * twinkle);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 246, 224, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    // Vẽ tuyết rơi mượt
    for (let i = 0; i < snowflakes.length; i += 1) {
      const f = snowflakes[i];
      f.wobble += f.wobbleSpeed;
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.wobble) * 0.34;

      if (f.y > height + 6) {
        f.y = -6;
        f.x = Math.random() * width;
      }
      if (f.x > width + 6) f.x = -6;
      if (f.x < -6) f.x = width + 6;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240, 248, 255, ${f.alpha.toFixed(3)})`;
      ctx.fill();
    }

    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(tick);
}

/* ==========================================================================
   PHẦN 3: NHẠC NỀN BẰNG FILE MP3 (audio/nhac-nen.mp3)
   Thử phát khi tải trang; trên trình duyệt chặn autoplay,
   phát ở tương tác đầu tiên thay vì yêu cầu người dùng tìm nút Nhạc.
   ========================================================================== */
function createMusicPlayer() {
  const audio = document.getElementById("bg-music");
  if (!audio) {
    return {
      toggle: async () => false,
      start: async () => false,
      stop: () => {},
      isPlaying: () => false
    };
  }

  audio.volume = 0.7;
  audio.loop = true;

  async function start() {
    try {
      await audio.play();
      return true;
    } catch (err) {
      console.warn("Không thể phát nhạc nền:", err);
      return false;
    }
  }

  function stop() {
    audio.pause();
  }

  async function toggle() {
    if (audio.paused) {
      return await start();
    }
    stop();
    return false;
  }

  return {
    toggle,
    start,
    stop,
    isPlaying: () => !audio.paused
  };
}

/* ==========================================================================
   PHẦN 4: VÒNG ẢNH POLAROID 3D QUANH CÂY THÔNG + TƯƠNG TÁC
   ========================================================================== */
function initApp() {
  initSkyCanvas();
  const musicBox = createMusicPlayer();

  const stage = document.getElementById("stage");
  const orbitLayer = document.getElementById("orbit-layer");
  const btnMusic = document.getElementById("btn-music");
  const btnOrbit = document.getElementById("btn-orbit");
  const starButton = document.getElementById("star-button");

  function syncMusicButton(playing) {
    if (!btnMusic) return;
    btnMusic.classList.toggle("is-playing", playing);
    btnMusic.setAttribute("aria-pressed", String(playing));
    btnMusic.setAttribute("aria-label", playing ? "Tắt nhạc Giáng sinh" : "Bật nhạc Giáng sinh");
  }

  // Thử phát ngay khi trang chạy. Nếu trình duyệt điện thoại chặn autoplay,
  // tự động phát ngay ở cú chạm/nhấn đầu tiên (kể cả touchend/click trên iOS Safari).
  void musicBox.start().then((playing) => {
    syncMusicButton(playing);
    if (playing) removeUnlockListeners();
  });

  const unlockMusic = (event) => {
    if (event?.target instanceof Element && event.target.closest("#btn-music")) {
      return;
    }

    if (musicBox.isPlaying()) {
      syncMusicButton(true);
      removeUnlockListeners();
      return;
    }

    void musicBox.start().then((playing) => {
      syncMusicButton(playing);
      if (playing) removeUnlockListeners();
    });
  };

  function removeUnlockListeners() {
    document.removeEventListener("pointerdown", unlockMusic, true);
    document.removeEventListener("touchend", unlockMusic, true);
    document.removeEventListener("click", unlockMusic, true);
    document.removeEventListener("keydown", unlockMusic, true);
  }

  document.addEventListener("pointerdown", unlockMusic, true);
  document.addEventListener("touchend", unlockMusic, true);
  document.addEventListener("click", unlockMusic, true);
  document.addEventListener("keydown", unlockMusic, true);

  // Memory Modal elements
  const memoryModal = document.getElementById("memory-modal");
  const memoryClose = document.getElementById("memory-close");
  const memoryImg = document.getElementById("memory-img");
  const memoryDate = document.getElementById("memory-date");
  const memoryCounter = document.getElementById("memory-counter");
  const memoryTitle = document.getElementById("memory-title");
  const memoryMessage = document.getElementById("memory-message");
  const memoryWish = document.getElementById("memory-wish");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnHeart = document.getElementById("btn-heart");
  const heartCountEl = document.getElementById("heart-count");
  const heartsLayer = document.getElementById("hearts-layer");

  // Letter Modal elements
  const letterModal = document.getElementById("letter-modal");
  const letterClose = document.getElementById("letter-close");
  const letterBadge = document.getElementById("letter-badge");
  const letterTitle = document.getElementById("letter-title");
  const letterDate = document.getElementById("letter-date");
  const letterPhotoFrame = document.getElementById("letter-photo-frame");
  const letterPhoto = document.getElementById("letter-photo");
  const letterSalutation = document.getElementById("letter-salutation");
  const letterContent = document.getElementById("letter-content");
  const letterClosing = document.getElementById("letter-closing");
  const letterSignature = document.getElementById("letter-signature");
  const letterPs = document.getElementById("letter-ps");

  // Điền sẵn nội dung lá thư trong ngôi sao
  letterBadge.textContent = SPECIAL_LETTER.badge;
  letterTitle.textContent = SPECIAL_LETTER.title;
  letterDate.textContent = SPECIAL_LETTER.date;
  if (letterPhoto && letterPhotoFrame) {
    if (SPECIAL_LETTER.photo) {
      letterPhoto.src = SPECIAL_LETTER.photo;
      letterPhotoFrame.style.display = "block";
    } else {
      letterPhotoFrame.style.display = "none";
    }
  }
  letterSalutation.textContent = SPECIAL_LETTER.salutation;
  letterContent.innerHTML = "";
  SPECIAL_LETTER.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterContent.appendChild(p);
  });
  letterClosing.textContent = SPECIAL_LETTER.closing;
  letterSignature.textContent = SPECIAL_LETTER.signature;
  letterPs.textContent = SPECIAL_LETTER.ps;

  // Chuẩn bị danh sách ảnh (có placeholder nếu thiếu file thật)
  const resolvedSrcs = MEMORIES.map((m, i) => ({
    primary: m.src,
    fallback: createPlaceholderDataUri(m, i)
  }));

  // Lưu số tim theo từng tấm ảnh (không bắt buộc localStorage để gọn nhẹ)
  const heartCounts = MEMORIES.map(() => 0);

  // Dựng 8 thẻ Polaroid quanh cây thông
  const cards = MEMORIES.map((memory, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid-card";
    card.setAttribute("aria-label", `Mở kỷ niệm: ${memory.title}`);

    const frame = document.createElement("div");
    frame.className = "polaroid-frame" + (memory.aspect === "1:1" ? " is-square" : "");

    const img = document.createElement("img");
    img.alt = memory.title;
    img.loading = "eager";
    img.draggable = false;
    img.src = resolvedSrcs[index].primary;
    img.addEventListener("error", () => {
      if (img.src !== resolvedSrcs[index].fallback) {
        resolvedSrcs[index].primary = resolvedSrcs[index].fallback;
        img.src = resolvedSrcs[index].fallback;
      }
    });

    const caption = document.createElement("div");
    caption.className = "polaroid-caption";
    caption.textContent = memory.title;

    frame.appendChild(img);
    card.appendChild(frame);
    card.appendChild(caption);

    card.addEventListener("click", (ev) => {
      // Nếu vừa vuốt/kéo để xoay thì không mở nhầm modal
      if (hasDragged) {
        ev.preventDefault();
        return;
      }
      openMemoryModal(index);
    });

    orbitLayer.appendChild(card);
    return card;
  });

  // Trạng thái quỹ đạo 3D
  let rotationAngle = 0;
  const AUTO_SPEED = 0.0036; // Tốc độ xoay tự động dịu êm
  let velocity = 0; // Quán tính sau khi vuốt
  let userPaused = false; // Người dùng bấm nút Tạm dừng
  let modalOpen = false; // Đang mở modal ảnh hoặc lá thư
  let isDragging = false;
  let hasDragged = false;
  let lastPointerX = 0;
  let dragStartX = 0;
  let activeMemoryIndex = 0;

  let radiusX = 150;
  let radiusY = 58;

  function updateOrbitRadii() {
    const rect = stage.getBoundingClientRect();
    const w = rect.width || window.innerWidth;
    const h = rect.height || window.innerHeight;
    radiusX = Math.min(w * 0.39, 320);
    radiusY = Math.min(h * 0.145, 92);
  }

  updateOrbitRadii();
  window.addEventListener("resize", updateOrbitRadii);

  function renderOrbit() {
    if (!modalOpen && !isDragging) {
      if (Math.abs(velocity) > 0.0001) {
        rotationAngle += velocity;
        velocity *= 0.935; // Giảm dần quán tính mượt mà
      } else if (!userPaused) {
        rotationAngle += AUTO_SPEED;
      }
    }

    const count = cards.length;
    for (let i = 0; i < count; i += 1) {
      const angle = rotationAngle + (i / count) * Math.PI * 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle); // -1 (phía sau cây) -> +1 (phía trước cây)
      const depth = (sin + 1) / 2; // 0 -> 1

      const x = cos * radiusX;
      const y = sin * radiusY - 4;
      const scale = 0.56 + depth * 0.48; // 0.56 (sau) -> 1.04 (trước)
      const opacity = 0.36 + depth * 0.64; // 0.36 (sau) -> 1.0 (trước)
      const tilt = cos * 6.5; // Nghiêng nhẹ Polaroid rất tự nhiên

      // Cây thông nằm ở z-index: 20
      // Ảnh sau cây: z-index 5..18 | Ảnh trước cây: z-index 24..37
      const zIndex = sin > 0 ? Math.round(24 + depth * 13) : Math.round(5 + depth * 13);

      const card = cards[i];
      card.style.zIndex = String(zIndex);
      card.style.opacity = opacity.toFixed(3);
      card.style.transform =
        `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) ` +
        `scale(${scale.toFixed(3)}) rotate(${tilt.toFixed(2)}deg)`;
    }

    requestAnimationFrame(renderOrbit);
  }

  requestAnimationFrame(renderOrbit);

  // Vuốt/kéo ngang (hỗ trợ cả touch trên điện thoại lẫn mouse trên máy tính)
  stage.addEventListener("pointerdown", (ev) => {
    if (ev.target.closest("#star-button")) return;
    isDragging = true;
    hasDragged = false;
    dragStartX = ev.clientX;
    lastPointerX = ev.clientX;
    velocity = 0;
    stage.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (ev) => {
    if (!isDragging) return;
    const dx = ev.clientX - lastPointerX;
    lastPointerX = ev.clientX;
    if (Math.abs(ev.clientX - dragStartX) > 6) {
      hasDragged = true;
    }
    const deltaAngle = dx * 0.0068;
    rotationAngle += deltaAngle;
    velocity = deltaAngle * 0.85;
  });

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    stage.classList.remove("is-dragging");
    // Reset cờ hasDragged sau 1 nhịp để lần tap tiếp theo hoạt động bình thường
    window.setTimeout(() => {
      hasDragged = false;
    }, 60);
  }

  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  // Nút Bật/Tắt nhạc nền (chỉ chạy sau lần chạm đầu tiên của người dùng)
  btnMusic.addEventListener("click", async () => {
    const playing = await musicBox.toggle();
    syncMusicButton(playing);
    if (playing) removeUnlockListeners();
  });

  // Nút Tạm dừng/Tiếp tục vòng xoay
  btnOrbit.addEventListener("click", () => {
    userPaused = !userPaused;
    btnOrbit.classList.toggle("is-paused", userPaused);
    btnOrbit.classList.toggle("is-active", !userPaused);
    btnOrbit.setAttribute("aria-pressed", String(userPaused));
    btnOrbit.setAttribute("aria-label", userPaused ? "Tiếp tục vòng xoay" : "Tạm dừng vòng xoay");
  });

  /* ------------------------------------------------------------------------
     MODAL 1: XEM CHI TIẾT TẤM ẢNH POLAROID
     ------------------------------------------------------------------------ */
  function renderMemory(index) {
    activeMemoryIndex = (index + MEMORIES.length) % MEMORIES.length;
    const m = MEMORIES[activeMemoryIndex];

    memoryImg.src = resolvedSrcs[activeMemoryIndex].primary;
    memoryImg.alt = m.title;
    memoryDate.textContent = m.date || "";
    memoryDate.style.display = m.date ? "inline-block" : "none";
    memoryCounter.textContent = `Kỷ niệm ${activeMemoryIndex + 1} / ${MEMORIES.length}`;
    memoryTitle.textContent = m.title;
    memoryMessage.textContent = `“${m.message}”`;
    memoryWish.textContent = m.wish;

    const count = heartCounts[activeMemoryIndex];
    heartCountEl.textContent = String(count);
    btnHeart.classList.toggle("is-liked", count > 0);
  }

  function openMemoryModal(index) {
    modalOpen = true;
    renderMemory(index);
    memoryModal.removeAttribute("hidden");
    requestAnimationFrame(() => {
      memoryModal.classList.add("is-open");
    });
  }

  function closeMemoryModal() {
    memoryModal.classList.remove("is-open");
    window.setTimeout(() => {
      if (!memoryModal.classList.contains("is-open")) {
        memoryModal.setAttribute("hidden", "");
      }
    }, 300);
    modalOpen = letterModal.classList.contains("is-open");
  }

  function spawnFloatingHearts() {
    const emojis = ["❤", "💖", "💗", "💕"];
    const total = 4;
    for (let i = 0; i < total; i += 1) {
      const el = document.createElement("span");
      el.className = "floating-heart";
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.right = `${16 + Math.random() * 54}px`;
      el.style.setProperty("--drift", `${(Math.random() * 28 - 14).toFixed(0)}px`);
      el.style.setProperty("--drift-end", `${(Math.random() * 68 - 34).toFixed(0)}px`);
      el.style.setProperty("--rot", `${(Math.random() * 34 - 17).toFixed(0)}deg`);
      el.style.animationDelay = `${i * 0.08}s`;
      heartsLayer.appendChild(el);
      el.addEventListener("animationend", () => el.remove());
    }
  }

  btnHeart.addEventListener("click", () => {
    heartCounts[activeMemoryIndex] += 1;
    heartCountEl.textContent = String(heartCounts[activeMemoryIndex]);
    btnHeart.classList.remove("is-liked");
    void btnHeart.offsetWidth; // Kích hoạt lại hiệu ứng nhịp tim
    btnHeart.classList.add("is-liked");
    spawnFloatingHearts();
  });

  btnPrev.addEventListener("click", () => renderMemory(activeMemoryIndex - 1));
  btnNext.addEventListener("click", () => renderMemory(activeMemoryIndex + 1));
  memoryClose.addEventListener("click", closeMemoryModal);

  // Vuốt ngang trái/phải có chủ đích trong modal ảnh trên điện thoại.
  // Không kích hoạt khi người dùng đang cuộn dọc đọc lời chúc.
  let modalSwipeStartX = 0;
  let modalSwipeStartY = 0;
  let modalSwipeCancelled = true;
  const memoryCardEl = memoryModal.querySelector(".memory-card");

  memoryModal.addEventListener("touchstart", (ev) => {
    if (ev.touches.length !== 1 || ev.target.closest("button")) {
      modalSwipeCancelled = true;
      return;
    }
    modalSwipeStartX = ev.touches[0].clientX;
    modalSwipeStartY = ev.touches[0].clientY;
    modalSwipeCancelled = false;
  }, { passive: true });

  memoryModal.addEventListener("touchmove", (ev) => {
    if (modalSwipeCancelled || ev.touches.length !== 1) return;
    const dx = Math.abs(ev.touches[0].clientX - modalSwipeStartX);
    const dy = Math.abs(ev.touches[0].clientY - modalSwipeStartY);
    if (dy > 12 && dy >= dx) {
      modalSwipeCancelled = true;
    }
  }, { passive: true });

  memoryModal.addEventListener("touchend", (ev) => {
    if (modalSwipeCancelled || !ev.changedTouches.length) return;
    const dx = ev.changedTouches[0].clientX - modalSwipeStartX;
    const dy = ev.changedTouches[0].clientY - modalSwipeStartY;
    modalSwipeCancelled = true;

    if (Math.abs(dx) > 80 && Math.abs(dx) > Math.abs(dy) * 2) {
      if (dx < 0) renderMemory(activeMemoryIndex + 1);
      else renderMemory(activeMemoryIndex - 1);
      if (memoryCardEl) memoryCardEl.scrollTop = 0;
    }
  }, { passive: true });

  /* ------------------------------------------------------------------------
     MODAL 2: LÁ THƯ GIÁNG SINH ĐẶC BIỆT (NGÔI SAO VÀNG)
     ------------------------------------------------------------------------ */
  function openLetterModal() {
    modalOpen = true;
    letterModal.removeAttribute("hidden");
    requestAnimationFrame(() => {
      letterModal.classList.add("is-open");
    });
  }

  function closeLetterModal() {
    letterModal.classList.remove("is-open");
    window.setTimeout(() => {
      if (!letterModal.classList.contains("is-open")) {
        letterModal.setAttribute("hidden", "");
      }
    }, 340);
    modalOpen = memoryModal.classList.contains("is-open");
  }

  starButton.addEventListener("click", (ev) => {
    ev.stopPropagation();
    openLetterModal();
  });
  letterClose.addEventListener("click", closeLetterModal);

  // Chạm vùng tối bên ngoài để đóng modal
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", () => {
      const target = backdrop.getAttribute("data-close");
      if (target === "memory") closeMemoryModal();
      if (target === "letter") closeLetterModal();
    });
  });

  // Hỗ trợ bàn phím trên máy tính
  window.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (memoryModal.classList.contains("is-open")) closeMemoryModal();
      if (letterModal.classList.contains("is-open")) closeLetterModal();
    } else if (memoryModal.classList.contains("is-open")) {
      if (ev.key === "ArrowLeft") renderMemory(activeMemoryIndex - 1);
      if (ev.key === "ArrowRight") renderMemory(activeMemoryIndex + 1);
    }
  });
}

document.addEventListener("DOMContentLoaded", initApp);
