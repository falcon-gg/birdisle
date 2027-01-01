// Roda antes de a página aparecer: se o jogo está recarregando para trocar de mundo, o último quadro do filme já cobre tudo (src/entrada.js).
try {
  const t = JSON.parse(sessionStorage.getItem("birdisle.troca"));
  if (t && Date.now() - t.em < 60000) {
    const q = sessionStorage.getItem("birdisle.capa"); // o último quadro do vídeo que o Owner escolheu
    if (q !== null) document.documentElement.style.setProperty("--capa", q ? `url(${q})` : "none");
    document.documentElement.classList.add(t.capa === "filme" ? "trocando-filme" : "trocando");
  }
} catch { /* sem armazenamento: aparece a tela de carregar */ }
