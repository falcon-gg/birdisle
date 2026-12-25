// Relógio da página do painel. Em uma aba escondida o navegador atrasa os timers da página em até um minuto, e o show iria junto;
// os de um Worker continuam na hora. Recebe [id, ms] (ms = 0 desliga) e devolve o id a cada batida.
const lacos = {};
onmessage = ({ data: [id, ms] }) => {
  clearInterval(lacos[id]);
  delete lacos[id];
  if (ms) lacos[id] = setInterval(() => postMessage(id), ms);
};
