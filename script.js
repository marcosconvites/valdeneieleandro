// Convite Valdenei Junior & Leandro
(() => {
  const dataEvento = new Date("2027-01-09T17:00:00-03:00").getTime();
  const elementos = {
    dias: document.getElementById("dias"),
    horas: document.getElementById("horas"),
    minutos: document.getElementById("minutos"),
    segundos: document.getElementById("segundos")
  };

  let intervalo;
  function atualizarContagem() {
    const agora = Date.now();
    const restante = dataEvento - agora;

    if (restante <= 0) {
      const contagem = document.querySelector(".contagem");
      if (contagem) contagem.innerHTML = "<p>Chegou o grande dia! Celebrem o amor.</p>";
      clearInterval(intervalo);
      return;
    }

    const dias = Math.floor(restante / 86400000);
    const horas = Math.floor((restante % 86400000) / 3600000);
    const minutos = Math.floor((restante % 3600000) / 60000);
    const segundos = Math.floor((restante % 60000) / 1000);

    elementos.dias.textContent = String(dias).padStart(3, "0");
    elementos.horas.textContent = String(horas).padStart(2, "0");
    elementos.minutos.textContent = String(minutos).padStart(2, "0");
    elementos.segundos.textContent = String(segundos).padStart(2, "0");
  }

  atualizarContagem();
  intervalo = setInterval(atualizarContagem, 1000);

  document.getElementById("salvarData")?.addEventListener("click", () => {
    const conteudo = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Convites//Valdenei Junior e Leandro//PT-BR",
      "BEGIN:VEVENT",
      "UID:casamento-valdenei-leandro-20270109@convite",
      "DTSTAMP:20261209T120000Z",
      "DTSTART;TZID=America/Sao_Paulo:20270109T170000",
      "DTEND;TZID=America/Sao_Paulo:20270109T230000",
      "SUMMARY:Casamento de Valdenei Junior e Leandro",
      "LOCATION:Recanto João Gouveia - Av. Pará / Rod. GO-060, Setor Parque das Estrelas, saída para Goiânia, Iporá - GO",
      "URL:https://maps.app.goo.gl/HgHdSHSeSfah65NQ6",
      "DESCRIPTION:Vamos celebrar juntos este dia especial!",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\\r\\n");

    const arquivo = new Blob([conteudo], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement("a");
    link.href = url;
    link.download = "casamento-valdenei-junior-e-leandro.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  // Revela textos e fotografias conforme entram na área visível durante a rolagem.
  document.documentElement.classList.add("js-enabled");
  const itensRevelacao = document.querySelectorAll(".revelar");
  if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver((entradas, observer) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observer.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -45px 0px" });
    itensRevelacao.forEach((item) => observador.observe(item));
  } else {
    itensRevelacao.forEach((item) => item.classList.add("visivel"));
  }

  // Copia a chave Pix para facilitar o presente.
  const botaoPix = document.getElementById("copiarPix");
  botaoPix?.addEventListener("click", async () => {
    const chave = "976.283.521-20";
    try {
      await navigator.clipboard.writeText(chave);
      botaoPix.textContent = "✓  CHAVE COPIADA";
      botaoPix.classList.add("copiado");
    } catch (erro) {
      const campo = document.createElement("textarea");
      campo.value = chave;
      campo.setAttribute("readonly", "");
      campo.style.position = "absolute";
      campo.style.left = "-9999px";
      document.body.appendChild(campo);
      campo.select();
      document.execCommand("copy");
      campo.remove();
      botaoPix.textContent = "✓  CHAVE COPIADA";
      botaoPix.classList.add("copiado");
    }
    window.setTimeout(() => {
      botaoPix.innerHTML = "⧉ &nbsp; COPIAR CHAVE PIX";
      botaoPix.classList.remove("copiado");
    }, 2600);
  });

  // Abertura do envelope: o clique inicia a experiência e libera a reprodução de áudio.
  const telaEnvelope = document.getElementById("telaEnvelope");
  const botaoAbrir = document.getElementById("abrirEnvelope");
  const musica = document.getElementById("musicaConvite");
  const controleMusica = document.getElementById("controleMusica");

  if (musica) {
    musica.volume = 0.42;
    musica.loop = true;
  }

  async function abrirConvite() {
    if (!telaEnvelope || telaEnvelope.classList.contains("aberto")) return;
    telaEnvelope.classList.add("aberto");
    document.body.classList.add("convite-iniciado");

    if (musica) {
      try {
        await musica.play();
        controleMusica?.classList.remove("desligada");
        if (controleMusica) {
          controleMusica.setAttribute("aria-label", "Desligar música");
          controleMusica.setAttribute("title", "Desligar música");
          controleMusica.querySelector(".texto-musica").textContent = "MÚSICA";
        }
      } catch (erro) {
        if (controleMusica) {
          controleMusica.classList.add("desligada");
          controleMusica.querySelector(".texto-musica").textContent = "ATIVAR SOM";
        }
      }
    }

    window.setTimeout(() => {
      telaEnvelope?.classList.add("saindo");
      window.setTimeout(() => telaEnvelope?.remove(), 1000);
    }, 950);
  }

  botaoAbrir?.addEventListener("click", abrirConvite);
  document.querySelector(".lacre-envelope")?.addEventListener("click", abrirConvite);

  controleMusica?.addEventListener("click", async () => {
    if (!musica) return;
    if (musica.paused) {
      try {
        await musica.play();
        controleMusica.classList.remove("desligada");
        controleMusica.setAttribute("aria-label", "Desligar música");
        controleMusica.setAttribute("title", "Desligar música");
        controleMusica.querySelector(".texto-musica").textContent = "MÚSICA";
      } catch (erro) {
        controleMusica.classList.add("desligada");
        controleMusica.querySelector(".texto-musica").textContent = "INDISPONÍVEL";
      }
    } else {
      musica.pause();
      controleMusica.classList.add("desligada");
      controleMusica.setAttribute("aria-label", "Ligar música");
      controleMusica.setAttribute("title", "Ligar música");
      controleMusica.querySelector(".texto-musica").textContent = "SOM OFF";
    }
  });

})();
