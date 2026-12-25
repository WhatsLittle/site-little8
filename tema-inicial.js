(function () {
    const CHAVE_TEMA = "little8-tema";
    const TEMAS_VALIDOS = ["claro", "escuro"];

    let temaSalvo = null;

    try {
        temaSalvo = localStorage.getItem(CHAVE_TEMA);
    } catch (erro) {
        temaSalvo = null;
    }

    const sistemaPrefereEscuro = window
        .matchMedia("(prefers-color-scheme: dark)")
        .matches;
    const temaDoSistema = sistemaPrefereEscuro ? "escuro" : "claro";
    const temaInicial = TEMAS_VALIDOS.includes(temaSalvo)
        ? temaSalvo
        : temaDoSistema;

    document.documentElement.dataset.tema = temaInicial;
})();
