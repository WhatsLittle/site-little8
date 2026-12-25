const CHAVE_TEMA = "little8-tema";
const TEMA_CLARO = "claro";
const TEMA_ESCURO = "escuro";

const PADRAO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MINIMO_DIGITOS_TELEFONE = 10;

const SELETOR_BLOCOS_ENTRADA = [
    ".cabecalho-secao",
    ".cartao-servico",
    ".cartao-projeto",
    ".passo-processo",
    ".pergunta-frequente",
    ".area-formulario",
    ".area-expediente"
].join(", ");

function mostrarDataAtual() {
    const elementoData = document.querySelector(".barra-superior__data");
    if (!elementoData) {
        return;
    }

    const agora = new Date();
    const formatador = new Intl.DateTimeFormat("pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
    const ano = agora.getFullYear();
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const dia = String(agora.getDate()).padStart(2, "0");

    elementoData.textContent = formatador.format(agora);
    elementoData.dateTime = `${ano}-${mes}-${dia}`;
}

function salvarTema(tema) {
    try {
        localStorage.setItem(CHAVE_TEMA, tema);
    } catch (erro) {
        /* Sem armazenamento disponível: o tema vale só para esta visita. */
    }
}

function atualizarRotuloTema(botaoTema) {
    const temaAtual = document.documentElement.dataset.tema;
    const proximoTema = temaAtual === TEMA_ESCURO ? TEMA_CLARO : TEMA_ESCURO;

    botaoTema.setAttribute("aria-label", `Ativar modo ${proximoTema}`);
}

function iniciarTema() {
    const botaoTema = document.querySelector(".botao-tema");
    if (!botaoTema) {
        return;
    }

    atualizarRotuloTema(botaoTema);
    botaoTema.hidden = false;

    botaoTema.addEventListener("click", () => {
        const temaAtual = document.documentElement.dataset.tema;
        const novoTema = temaAtual === TEMA_ESCURO ? TEMA_CLARO : TEMA_ESCURO;

        document.documentElement.dataset.tema = novoTema;
        atualizarRotuloTema(botaoTema);
        salvarTema(novoTema);
    });
}

function iniciarDuvidasFrequentes() {
    const botoesPergunta = document.querySelectorAll(".pergunta-frequente__botao");

    botoesPergunta.forEach((botaoPergunta) => {
        const idResposta = botaoPergunta.getAttribute("aria-controls");
        const resposta = document.getElementById(idResposta);
        if (!resposta) {
            return;
        }

        botaoPergunta.setAttribute("aria-expanded", "false");
        resposta.hidden = true;

        botaoPergunta.addEventListener("click", () => {
            const estaAberta = botaoPergunta.getAttribute("aria-expanded") === "true";

            botaoPergunta.setAttribute("aria-expanded", String(!estaAberta));
            resposta.hidden = estaAberta;
        });
    });
}

function lerEnderecoWhatsapp() {
    const linkWhatsapp = document.querySelector(".link-contato--whatsapp");

    return linkWhatsapp ? linkWhatsapp.href : "";
}

function montarTextoPedido(dados) {
    const linhas = [
        "*Novo pedido de orçamento | Little8*",
        "",
        `*Nome:* ${dados.nome}`,
        `*Contato:* ${dados.contato}`,
        `*Serviço:* ${dados.servico}`
    ];

    if (dados.mensagem) {
        linhas.push(`*Mensagem:* ${dados.mensagem}`);
    }

    return linhas.join("\n");
}

function contatoEhValido(contato) {
    const digitos = contato.replace(/\D/g, "");

    return PADRAO_EMAIL.test(contato) || digitos.length >= MINIMO_DIGITOS_TELEFONE;
}

function iniciarFormularioOrcamento() {
    const formulario = document.querySelector(".formulario-orcamento");
    const enderecoWhatsapp = lerEnderecoWhatsapp();
    if (!formulario || !enderecoWhatsapp) {
        return;
    }

    const campoNome = formulario.elements.nome;
    const campoContato = formulario.elements.contato;
    const retorno = formulario.querySelector(".formulario-orcamento__retorno");

    formulario.addEventListener("input", (evento) => {
        evento.target.setCustomValidity("");
    });

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const nome = campoNome.value.trim();
        const contato = campoContato.value.trim();
        const mensagem = formulario.elements.mensagem.value.trim();

        campoNome.setCustomValidity(nome ? "" : "Informe o seu nome.");
        campoContato.setCustomValidity(
            contatoEhValido(contato)
                ? ""
                : "Informe um WhatsApp com DDD ou um e-mail válido."
        );

        if (!formulario.reportValidity()) {
            return;
        }

        const textoPedido = montarTextoPedido({
            nome,
            contato,
            servico: formulario.elements.servico.value,
            mensagem
        });
        const linkPedido = `${enderecoWhatsapp}?text=${encodeURIComponent(textoPedido)}`;

        window.open(linkPedido, "_blank", "noopener");

        if (retorno) {
            retorno.textContent =
                "Pedido montado. Confirme o envio na janela do WhatsApp que abriu.";
        }
    });
}

function iniciarModalPrivacidade() {
    const modal = document.querySelector(".modal-privacidade");
    const botaoAbrir = document.querySelector(".botao-privacidade");
    const botaoFechar = document.querySelector(".modal-privacidade__fechar");
    if (!modal || !botaoAbrir || !botaoFechar) {
        return;
    }

    botaoAbrir.addEventListener("click", () => modal.showModal());
    botaoFechar.addEventListener("click", () => modal.close());

    modal.addEventListener("click", (evento) => {
        if (evento.target === modal) {
            modal.close();
        }
    });
}

function atualizarAnos() {
    const anoAtual = String(new Date().getFullYear());
    const elementosAno = document.querySelectorAll(".ano-atual");

    elementosAno.forEach((elementoAno) => {
        elementoAno.textContent = anoAtual;
    });
}

function iniciarSelo() {
    const selo = document.querySelector(".selo");
    if (!selo || !("IntersectionObserver" in window)) {
        return;
    }

    const observadorSelo = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            selo.classList.toggle("selo--girando", entrada.isIntersecting);
        });
    });

    observadorSelo.observe(selo);
}

function iniciarBotaoWhatsappFixo() {
    const botao = document.querySelector(".botao-whatsapp-fixo");
    const marcadorInicio = document.querySelector(".navegacao-secoes");
    const secaoOrcamento = document.getElementById("orcamento");
    const enderecoWhatsapp = lerEnderecoWhatsapp();
    if (
        !botao
        || !marcadorInicio
        || !secaoOrcamento
        || !enderecoWhatsapp
        || !("IntersectionObserver" in window)
    ) {
        return;
    }

    botao.href = enderecoWhatsapp;

    let passouDaPrimeiraTela = false;
    let estaNoOrcamento = false;

    function atualizarVisibilidade() {
        const deveAparecer = passouDaPrimeiraTela && !estaNoOrcamento;

        botao.classList.toggle("botao-whatsapp-fixo--visivel", deveAparecer);
    }

    new IntersectionObserver(([entrada]) => {
        passouDaPrimeiraTela = !entrada.isIntersecting
            && entrada.boundingClientRect.top < 0;
        atualizarVisibilidade();
    }).observe(marcadorInicio);

    new IntersectionObserver(([entrada]) => {
        estaNoOrcamento = entrada.isIntersecting;
        atualizarVisibilidade();
    }).observe(secaoOrcamento);
}

function iniciarEntradaSuave() {
    const prefereMenosMovimento = window
        .matchMedia("(prefers-reduced-motion: reduce)")
        .matches;
    if (prefereMenosMovimento || !("IntersectionObserver" in window)) {
        return;
    }

    const blocos = Array.from(document.querySelectorAll(SELETOR_BLOCOS_ENTRADA));
    const alturaDaTela = window.innerHeight;
    const blocosAbaixoDaTela = blocos.filter(
        (bloco) => bloco.getBoundingClientRect().top > alturaDaTela
    );
    const observadorEntrada = new IntersectionObserver(
        (entradas) => {
            entradas.forEach((entrada) => {
                if (!entrada.isIntersecting) {
                    return;
                }

                entrada.target.classList.add("revelar--visivel");
                observadorEntrada.unobserve(entrada.target);
            });
        },
        { rootMargin: "0px 0px -10% 0px" }
    );

    blocosAbaixoDaTela.forEach((bloco) => {
        bloco.classList.add("revelar");
        observadorEntrada.observe(bloco);
    });
}

mostrarDataAtual();
atualizarAnos();
iniciarTema();
iniciarDuvidasFrequentes();
iniciarFormularioOrcamento();
iniciarModalPrivacidade();
iniciarSelo();
iniciarBotaoWhatsappFixo();
iniciarEntradaSuave();
