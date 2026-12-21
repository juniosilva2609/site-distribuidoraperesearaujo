/* Distribuidora Peres & Araújo — comportamento do site */
(function () {
  var doc = document.documentElement;

  /* Data de hoje no horário de Brasília (UTC-3, sem horário de verão) */
  function hojeBRT() {
    var agora = new Date();
    return new Date(agora.getTime() + agora.getTimezoneOffset() * 60000 - 3 * 3600000);
  }
  var hoje = hojeBRT();

  /* 12 anos: de 08/01/2027 00:00 a 31/01/2027 23:59 (Brasília) */
  var ini = new Date(2027, 0, 8), fim = new Date(2027, 1, 1);
  if (hoje >= ini && hoje < fim) doc.classList.add("festa12");
  else doc.classList.remove("festa12");

  /* Anos de empresa: fundação em 08/01/2015 */
  var anos = hoje.getFullYear() - 2015;
  if (hoje.getMonth() === 0 && hoje.getDate() < 8) anos--;
  document.querySelectorAll("[data-anos]").forEach(function (el) { el.textContent = anos; });
  document.querySelectorAll("[data-ano]").forEach(function (el) { el.textContent = hoje.getFullYear(); });

  /* Aviso de boas festas e recesso: de 21/12/2026 a 03/01/2027 (Brasília). Abre uma vez por chegada ao site
     (não reabre ao navegar entre as páginas) e não grava nada no aparelho do visitante. */
  function avisoRecesso() {
    if (!(hoje >= new Date(2026, 11, 21) && hoje < new Date(2027, 0, 4))) return;
    var forcar = /[?&]aviso=1/.test(location.search), ref = document.referrer || "";
    if (!forcar && ref.indexOf(location.protocol + "//" + location.host + "/") === 0) return;
    var texto = "Feliz Natal, boas festas e um excelente Ano Novo! Recesso de fim de ano: atendemos até quarta-feira, 23/12, e retornamos na segunda-feira, 04/01.";
    var d = document.createElement("div");
    d.className = "aviso-festas";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.setAttribute("aria-label", "Boas festas e recesso de fim de ano");
    d.innerHTML = '<div class="aviso-caixa"><button type="button" class="aviso-fechar" aria-label="Fechar aviso">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>' +
      '<img src="/assets/img/recesso/recesso-2026.webp" srcset="/assets/img/recesso/recesso-2026-720.webp 720w, /assets/img/recesso/recesso-2026.webp 1080w" sizes="(max-width:520px) 92vw, 460px" width="1080" height="1350" alt=""></div>';
    d.querySelector("img").alt = texto;
    var antes = document.activeElement, btn = d.querySelector(".aviso-fechar");
    function fechar() {
      document.removeEventListener("keydown", tecla, true);
      doc.classList.remove("aviso-aberto");
      if (d.parentNode) d.parentNode.removeChild(d);
      if (antes && antes.focus && antes !== document.body) antes.focus();
    }
    function tecla(e) {
      if (e.key === "Escape") { e.stopPropagation(); fechar(); }
      else if (e.key === "Tab") { e.preventDefault(); btn.focus(); }
    }
    btn.addEventListener("click", fechar);
    d.addEventListener("click", function (e) { if (e.target === d) fechar(); });
    document.addEventListener("keydown", tecla, true);
    document.body.appendChild(d);
    doc.classList.add("aviso-aberto");
    btn.focus();
  }

  document.addEventListener("DOMContentLoaded", function () {
    avisoRecesso();

    /* Menu mobile */
    var hamb = document.querySelector(".hamb");
    if (hamb) {
      hamb.addEventListener("click", function () {
        var aberto = doc.classList.toggle("menu-aberto");
        hamb.setAttribute("aria-expanded", aberto ? "true" : "false");
      });
      document.querySelectorAll(".menu > a").forEach(function (a) {
        a.addEventListener("click", function () {
          doc.classList.remove("menu-aberto");
          hamb.setAttribute("aria-expanded", "false");
        });
      });
    }

    /* Seletores de WhatsApp: um aberto por vez, fecham com clique fora ou Esc */
    var seletores = document.querySelectorAll(".wa-escolha");
    seletores.forEach(function (d) {
      d.addEventListener("toggle", function () {
        if (!d.open) return;
        seletores.forEach(function (o) { if (o !== d) o.removeAttribute("open"); });
      });
    });
    document.addEventListener("click", function (e) {
      seletores.forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute("open"); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      seletores.forEach(function (d) {
        if (d.open) { d.removeAttribute("open"); var s = d.querySelector("summary"); if (s) s.focus(); }
      });
      if (doc.classList.contains("menu-aberto") && hamb) { doc.classList.remove("menu-aberto"); hamb.setAttribute("aria-expanded", "false"); hamb.focus(); }
    });

    /* Entrada suave ao rolar */
    var itens = document.querySelectorAll(".revelar");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var io = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("visivel"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px" });
      itens.forEach(function (el) { io.observe(el); });
    } else {
      itens.forEach(function (el) { el.classList.add("visivel"); });
    }

    /* Novidades: posts com data futura ficam ocultos até o dia */
    var iso = hoje.getFullYear() + "-" + ("0" + (hoje.getMonth() + 1)).slice(-2) + "-" + ("0" + hoje.getDate()).slice(-2);
    document.querySelectorAll("[data-publicar]").forEach(function (el) {
      if (el.getAttribute("data-publicar") > iso) el.hidden = true; else el.hidden = false;
    });

    /* Novidades: filtro por categoria */
    var filtros = document.querySelectorAll(".filtros button");
    filtros.forEach(function (b) {
      b.addEventListener("click", function () {
        var cat = b.getAttribute("data-cat");
        filtros.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        document.querySelectorAll(".news-grid .news-card").forEach(function (c) {
          var ok = cat === "todas" || c.getAttribute("data-cat") === cat;
          var futuro = c.getAttribute("data-publicar") > iso;
          c.hidden = !ok || futuro;
        });
      });
    });

    /* Contato: o mapa do Google só é carregado com o clique do visitante (LGPD: consentimento prévio) */
    var mapa = document.getElementById("mapa"), btnMapa = document.getElementById("mapa-carregar");
    if (mapa && btnMapa) {
      btnMapa.addEventListener("click", function () {
        var f = document.createElement("iframe");
        f.src = mapa.getAttribute("data-src");
        f.title = "Localização da Distribuidora Peres & Araújo";
        f.loading = "lazy";
        f.referrerPolicy = "no-referrer";
        mapa.textContent = "";
        mapa.appendChild(f);
        f.focus();
      });
    }

    /* Contato: monta a mensagem e abre no WhatsApp do sócio escolhido ou no e-mail */
    var form = document.getElementById("form-contato");
    if (form) {
      /* Assunto: /contato/?assunto=consultoria já abre com a opção marcada; o exemplo da mensagem acompanha o assunto */
      var sel = form.querySelector("#assunto"), msg = form.querySelector("#mensagem"), phPadrao = msg.getAttribute("placeholder");
      var ajustarAssunto = function () {
        var o = sel.options[sel.selectedIndex];
        msg.setAttribute("placeholder", o && o.getAttribute("data-chave") === "consultoria" ? msg.getAttribute("data-ph-consultoria") : phPadrao);
      };
      var pedido = /[?&]assunto=([a-z-]+)/.exec(location.search);
      if (pedido) {
        for (var i = 0; i < sel.options.length; i++) {
          if (sel.options[i].getAttribute("data-chave") === pedido[1]) sel.selectedIndex = i;
        }
      }
      sel.addEventListener("change", ajustarAssunto);
      ajustarAssunto();
      var via = "whatsapp";
      form.querySelectorAll("button[data-via]").forEach(function (b) {
        b.addEventListener("click", function () { via = b.getAttribute("data-via"); });
      });
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var erro = document.getElementById("form-erro");
        var v = function (id) { return (form.querySelector("#" + id).value || "").trim(); };
        var falta = [];
        if (!v("nome")) falta.push("seu nome");
        if (!v("mensagem")) falta.push("a mensagem");
        if (falta.length) {
          erro.textContent = "Preencha " + falta.join(" e ") + " para enviar.";
          erro.hidden = false;
          form.querySelector(!v("nome") ? "#nome" : "#mensagem").focus();
          return;
        }
        erro.hidden = true;
        var linhas = ["Olá, tudo bem? Acessei o site da Distribuidora Peres & Araújo.", "",
          "Nome: " + v("nome")];
        if (v("orgao")) linhas.push("Órgão/Empresa: " + v("orgao"));
        if (v("email")) linhas.push("E-mail: " + v("email"));
        if (v("telefone")) linhas.push("Telefone: " + v("telefone"));
        linhas.push("Assunto: " + v("assunto"), "", v("mensagem"));
        var texto = linhas.join("\n");
        if (via === "email") {
          location.href = "mailto:distribuidora.peres@hotmail.com?subject=" +
            encodeURIComponent("Contato pelo site: " + v("assunto")) + "&body=" + encodeURIComponent(texto);
        } else {
          var socio = form.querySelector("input[name=socio]:checked").value;
          var url = "https://wa.me/" + socio + "?text=" + encodeURIComponent(texto);
          var w = window.open(url, "_blank");
          if (w) w.opener = null; else location.href = url;
        }
      });
    }
  });
})();
