{
  ("use strict");

  const TRAVEL_SEC = 50;
  const SAMPLES = 120;

  
  const getWordCount = () => (window.innerWidth < 600 ? 50 : 100);

  
  const getHeartPoint = (t) => {
    const s = Math.sin(t);
    const c = Math.cos(t);
    return {
      x: 16 * Math.pow(s, 3),
      y:
        13.5 * c -
        6.5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t),
    };
  };

 
  const buildHeart = (host) => {
    if (!host) return;

    host.innerHTML = "";
    const { clientWidth: w, clientHeight: h } = host;

   
    const points = Array.from({ length: SAMPLES + 1 }, (_, i) =>
      getHeartPoint((i / SAMPLES) * 2 * Math.PI)
    );

    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);

    const mnX = Math.min(...xs),
      mxX = Math.max(...xs);
    const mnY = Math.min(...ys),
      mxY = Math.max(...ys);

    const mcx = (mnX + mxX) / 2;
    const mcy = (mnY + mxY) / 2;
    const mhalf = Math.max(mxX - mnX, mxY - mnY) / 2;

    const cxPx = w / 2;
    const cyPx = h / 2;
    const scale = w * 0.34;

 
    const pathData = points
      .map((pt, i) => {
        const nx = (pt.x - mcx) / mhalf;
        const ny = -(pt.y - mcy) / mhalf;
        const x = (cxPx + nx * scale).toFixed(1);
        const y = (cyPx + ny * scale).toFixed(1);
        return `${i === 0 ? "M" : "L"}${x},${y}`;
      })
      .join("");

    const fullPath = `${pathData}Z`;

   
    host.style.setProperty("--heart-path", `path("${fullPath}")`);

    
    const wordCount = getWordCount();
    const isMobile = window.innerWidth < 600;
    const fontSize = isMobile
      ? Math.max(10, Math.round(w / 34))
      : Math.max(13, Math.round(w / 26));

    const fragment = document.createDocumentFragment();

    for (let j = 0; j < wordCount; j++) {
      const span = document.createElement("span");
      span.className = "ily ily-move";
      span.textContent = "I love you";

      Object.assign(span.style, {
        fontSize: `${fontSize}px`,
        offsetPath: `path("${fullPath}")`, 
        animationDelay: `${-((j / wordCount) * TRAVEL_SEC).toFixed(2)}s`,
      });

      fragment.appendChild(span);
    }

    host.appendChild(fragment);
  };

  
  const init = () => {
    const heartContainer = document.getElementById("heart");

    if (heartContainer) {
      let timer;
      const observer = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(() => buildHeart(heartContainer), 200);
      });

      observer.observe(heartContainer);
      buildHeart(heartContainer);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}
