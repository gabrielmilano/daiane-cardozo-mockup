// Daiane Cardozo Podologia Clínica — prévia (Negócios Smart)
(() => {
    const ZAP = "5547991228809";
    const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const linkZap = (texto) => `https://wa.me/${ZAP}?text=${encodeURIComponent(texto)}`;

    // links do WhatsApp com a mensagem já escrita
    document.querySelectorAll("[data-wa]").forEach((a) => {
        a.href = linkZap(a.dataset.wa);
        a.target = "_blank";
        a.rel = "noopener";
    });

    // título revelado palavra por palavra
    const titulo = document.querySelector("[data-palavras]");
    if (titulo) {
        titulo.innerHTML = titulo.textContent
            .trim()
            .split(/\s+/)
            .map((p, i) => `<span class="p"><span style="--i:${i}">${p}</span></span>`)
            .join(" ");
        requestAnimationFrame(() => requestAnimationFrame(() => titulo.classList.add("pronto")));
    }

    // revelar ao rolar
    const io = new IntersectionObserver(
        (entradas) => entradas.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add("visivel");
                io.unobserve(e.target);
            }
        }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll(".revela").forEach((el) => io.observe(el));

    // triagem: a mesma pergunta que a clínica faz no WhatsApp
    const CASOS = {
        encravada: {
            titulo: "Unha encravada",
            texto: "A parte da unha que está ferindo a pele é removida com cuidado, aliviando a dor. Você sai com orientação de corte e calçado para evitar que volte.",
            msg: "estou com unha encravada",
        },
        micose: {
            titulo: "Micose de unha (onicomicose)",
            texto: "O tratamento é feito em sessões, com protocolo definido na avaliação, que pode incluir laserterapia, e cuidados para fazer em casa.",
            msg: "estou com micose na unha",
        },
        calos: {
            titulo: "Calos e calosidades",
            texto: "A pele endurecida que dói ao caminhar é removida, e a Daiane investiga o que está causando o atrito para o calo não voltar tão cedo.",
            msg: "estou com calos que doem ao caminhar",
        },
        fissuras: {
            titulo: "Rachaduras no calcanhar (fissuras)",
            texto: "O excesso de pele seca é removido e a pele recebe hidratação para se recuperar, com orientação do que usar no dia a dia.",
            msg: "estou com rachaduras no calcanhar",
        },
        onicofose: {
            titulo: "Dor no canto da unha (onicofose)",
            texto: "É uma calosidade que se forma no canto ou embaixo da unha e incomoda no sapato. Na avaliação, ela é removida com precisão.",
            msg: "estou com dor no canto da unha",
        },
        prevencao: {
            titulo: "Cuidado preventivo",
            texto: "Corte técnico das unhas, desbaste e hidratação para manter os pés saudáveis, bonitos e sem incômodos.",
            msg: "quero fazer um cuidado preventivo dos pés",
        },
    };
    // área do pé, legenda e página de cada caso
    const ZONA = { encravada: "unha", micose: "unha", onicofose: "unha", calos: "sola", fissuras: "calcanhar", prevencao: "todo" };
    const LEGENDA = { encravada: "Canto da unha", micose: "Unhas", onicofose: "Sulco da unha", calos: "Planta do pé", fissuras: "Calcanhar", prevencao: "O pé inteiro" };
    const PAGINA = { encravada: "unha-encravada", micose: "micose-de-unha", onicofose: "onicofose", calos: "calos-e-calosidades", fissuras: "rachaduras-no-calcanhar", prevencao: "cuidados-preventivos" };
    const pe = document.querySelector(".triagem .pe");
    const resposta = document.querySelector(".triagem__resposta");
    const opcoes = [...document.querySelectorAll(".triagem__opcoes button")];
    let digitando = 0;

    function mostrar(botao) {
        const caso = CASOS[botao.dataset.caso];
        opcoes.forEach((b) => b.setAttribute("aria-checked", String(b === botao)));
        if (pe) {
            pe.dataset.zona = ZONA[botao.dataset.caso];
            pe.querySelector(".pe__legenda span").textContent = LEGENDA[botao.dataset.caso];
        }
        const mensagem = `Olá, Daiane! Vi seu site e gostaria de agendar uma avaliação: ${caso.msg}.`;
        const hora = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
        resposta.innerHTML = `
            <div class="resposta">
                <h3>${caso.titulo}</h3>
                <p>${caso.texto}</p>
                <div class="balao" aria-label="Mensagem que será enviada"><span class="balao__txt"></span><span class="balao__cursor" aria-hidden="true"></span><small>${hora}</small></div>
                <a class="botao botao--prata" href="${linkZap(mensagem)}" target="_blank" rel="noopener">Enviar para a Daiane no WhatsApp</a>
                <a class="resposta__mais" href="${PAGINA[botao.dataset.caso]}/">Saiba mais sobre ${caso.titulo.toLowerCase().replace(/ \(.*\)/, "")} →</a>
            </div>`;
        const alvo = resposta.querySelector(".balao__txt");
        const cursor = resposta.querySelector(".balao__cursor");
        const id = ++digitando;
        if (reduz) {
            alvo.textContent = mensagem;
            cursor.remove();
            return;
        }
        let i = 0;
        const passo = () => {
            if (id !== digitando) return;
            i = Math.min(mensagem.length, i + 2);
            alvo.textContent = mensagem.slice(0, i);
            if (i < mensagem.length) setTimeout(passo, 16);
            else setTimeout(() => cursor.remove(), 600);
        };
        passo();
    }
    // abre já mostrando um exemplo (depois do título entrar)
    if (opcoes[0]) setTimeout(() => { if (!opcoes.some((b) => b.getAttribute("aria-checked") === "true")) mostrar(opcoes[0]); }, reduz ? 0 : 1300);
    opcoes.forEach((b, idx) => {
        b.addEventListener("click", () => mostrar(b));
        // setas do teclado, como num grupo de opções
        b.addEventListener("keydown", (e) => {
            const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
            if (!d) return;
            e.preventDefault();
            const prox = opcoes[(idx + d + opcoes.length) % opcoes.length];
            prox.focus();
            mostrar(prox);
        });
    });

    // pontos do pé: tocar escolhe o caso daquela área
    document.querySelectorAll(".triagem .pe__alvo").forEach((alvo) => {
        const escolher = () => {
            const b = opcoes.find((o) => o.dataset.caso === alvo.dataset.caso);
            if (b) mostrar(b);
        };
        alvo.addEventListener("click", escolher);
        alvo.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                escolher();
            }
        });
    });

    // o traço do pé se desenha quando aparece
    const ioPe = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) {
            e.target.classList.add("desenhado");
            ioPe.unobserve(e.target);
        }
    }), { threshold: 0.3 });
    document.querySelectorAll(".pe").forEach((el) => ioPe.observe(el));

    // mapa: só carrega quando chega perto (não pesa a primeira tela)
    const mapa = document.querySelector("[data-mapa]");
    if (mapa) {
        const carregar = () => {
            const f = document.createElement("iframe");
            f.src = "https://www.google.com/maps?q=Daiane+Cardozo+Podologia+Cl%C3%ADnica,+Rua+F%C3%A1tima,+117,+Joinville&z=16&output=embed";
            f.title = "Mapa: Daiane Cardozo Podologia Clínica, Rua Fátima, 117, Joinville";
            f.loading = "lazy";
            f.referrerPolicy = "no-referrer-when-downgrade";
            mapa.replaceWith(f);
        };
        mapa.addEventListener("click", carregar);
        new IntersectionObserver((e, o) => {
            if (e[0].isIntersecting) {
                o.disconnect();
                carregar();
            }
        }, { rootMargin: "300px" }).observe(mapa);
    }
})();
