let medida = "cm";

function verificarCheckboxPar() {
    let checkCent = document.getElementById("medidaCentPar");
    let checkMet = document.getElementById("medidaMetPar");
    checkCent.checked = true;

    checkCent.addEventListener("change", () => {
        if (checkCent.checked) {
            checkMet.checked = false;
            medida = "cm";
            verificaMetragemPar()
        }
    });

    checkMet.addEventListener("change", () => {
        if (checkMet.checked) {
            checkCent.checked = false;
            medida = "m";
            verificaMetragemPar()
        }
    });
}

function verificaMetragemPar() {
    let aresta1Par = Number(document.getElementById("arestaParBase1").value);
    let aresta2Par = Number(document.getElementById("arestaParBase2").value);
    let alturaPar = Number(document.getElementById("alturaPar").value);

    if (aresta1Par == "" || aresta2Par == "" || alturaPar == "" || aresta1Par == 0 || aresta2Par == 0 || alturaPar == 0) {
        document.getElementById("areaParBase").innerText = `0.00 ${medida}²`;
        document.getElementById("areaParLat").innerText = `0.00 ${medida}²`;
        document.getElementById("areaParTot").innerText = `0.00 ${medida}²`;
        document.getElementById("volPar").innerText = `0.00 ${medida}³`;
    }
    else {
        calcularPar();
    }
}

function calcularPar() {
    console.log(`medida: ${medida}`);
    const valoresPar = [

    ];

    let aresta1Par = Number(document.getElementById("arestaParBase1").value);
    let aresta2Par = Number(document.getElementById("arestaParBase2").value);
    let alturaPar = Number(document.getElementById("alturaPar").value);

    let verVal = document.getElementById("verificaValores");

    if (aresta1Par == "" || aresta2Par == "" || alturaPar == "" || aresta1Par == 0 || aresta2Par == 0 || alturaPar == 0) {
        verVal.innerText = "Preencha todas as caixas corretamente";
    }
    else {
        verVal.innerText = "";
        valoresPar.push(aresta1Par, aresta2Par, alturaPar);

        // arestaBase1 * arestaBase2
        let areaParBase = valoresPar[0, 0] * valoresPar[0, 1];
        document.getElementById("areaParBase").innerText = `${areaParBase.toFixed(2)} ${medida}²`;

        // 2 * altura * (arestaBase1 + arestaBase2)
        let areaParLateral = 2 * valoresPar[0, 2] * (valoresPar[0, 0] + valoresPar[0, 1]);
        document.getElementById("areaParLat").innerText = `${areaParLateral.toFixed(2)} ${medida}²`;

        // areaBase * 2 + areaLateral
        let areaParTotal = areaParBase * 2 + areaParLateral;
        document.getElementById("areaParTot").innerText = `${areaParTotal.toFixed(2)} ${medida}²`;

        // arestaBase1 * arestaBase2 * altura
        let volumePar = valoresPar[0, 0] * valoresPar[0, 1] * valoresPar[0, 2];
        document.getElementById("volPar").innerText = `${volumePar.toFixed(2)} ${medida}³`;
    }
    console.log(valoresPar);


}

// ============================================================================== \\
let medida2 = "cm";

function verificarCheckboxCubo() {
    let checkCent = document.getElementById("medidaCentCubo");
    let checkMet = document.getElementById("medidaMetCubo");
    checkCent.checked = true;

    checkCent.addEventListener("change", () => {
        if (checkCent.checked) {
            checkMet.checked = false;
            medida2 = "cm";
            verificaMetragemCubo()
        }
    });

    checkMet.addEventListener("change", () => {
        if (checkMet.checked) {
            checkCent.checked = false;
            medida2 = "m";
            verificaMetragemCubo()
        }
    });
}

function verificaMetragemCubo() {
    let arestaCubo = document.getElementById("arestaCubo").value;

    if (arestaCubo == "" || arestaCubo == 0) {
        document.getElementById("areaCubBase").innerText = `0.00 ${medida2}²`;
        document.getElementById("areaCubLat").innerText = `0.00 ${medida2}²`;
        document.getElementById("areaCubTot").innerText = `0.00 ${medida2}²`;
        document.getElementById("diagonalCubBase").innerText = `0.00 ${medida2}`;
        document.getElementById("diagonalCubo").innerText = `0.00 ${medida2}`;
        document.getElementById("volCub").innerText = `0.00 ${medida2}³`;
    }
    else {
        calcularCubo();
    }
}

function calcularCubo() {
    let arestaCubo = document.getElementById("arestaCubo").value;

    let verValCub = document.getElementById("verificaValoresCubo");

    if (arestaCubo == "" || arestaCubo == 0) {
        verValCub.innerText = "Preencha todas as caixas corretamente";
    }
    else {
        verValCub.innerText = "";

        // arestaCubo² 
        let areaCuboBase = arestaCubo * arestaCubo;
        document.getElementById("areaCubBase").innerText = `${areaCuboBase.toFixed(2)} ${medida2}²`;

        // arestaCubo² * 4
        let areaCuboLateral = (arestaCubo * arestaCubo) * 4;
        document.getElementById("areaCubLat").innerText = `${areaCuboLateral.toFixed(2)} ${medida2}²`;

        // arestacubo² * 6
        let areaCuboTotal = (arestaCubo * arestaCubo) * 6;
        document.getElementById("areaCubTot").innerText = `${areaCuboTotal.toFixed(2)} ${medida2}²`;

        // raiz de (arestaCubo² + arestacubo²)
        let diagonalCuboBase = Math.sqrt(((arestaCubo) * (arestaCubo)) + ((arestaCubo) * (arestaCubo)));
        document.getElementById("diagonalCubBase").innerText = `${diagonalCuboBase.toFixed(2)} ${medida2}`;

        // raiz de (diagonalCuboBase² + arestaCubo²)
        let diagonalCubo = Math.sqrt((diagonalCuboBase) * (diagonalCuboBase) + (arestaCubo) * (arestaCubo));
        document.getElementById("diagonalCubo").innerText = `${diagonalCubo.toFixed(2)} ${medida2}`;

        // arestaCubo³
        let volumeCubo = arestaCubo * arestaCubo * arestaCubo;
        document.getElementById("volCub").innerText = `${volumeCubo.toFixed(2)} ${medida2}`;
    }
    console.log(`medida: ${medida2}`);

}

function carregaFunctions() {
    verificarCheckboxPar();

    document.getElementById("areaParBase").innerText = `0.00 ${medida}²`;
    document.getElementById("areaParLat").innerText = `0.00 ${medida}²`;
    document.getElementById("areaParTot").innerText = `0.00 ${medida}²`;
    document.getElementById("volPar").innerText = `0.00 ${medida}³`;

    verificarCheckboxCubo();

    document.getElementById("areaCubBase").innerText = `0.00 ${medida2}²`;
    document.getElementById("areaCubLat").innerText = `0.00 ${medida2}²`;
    document.getElementById("areaCubTot").innerText = `0.00 ${medida2}²`;
    document.getElementById("diagonalCubBase").innerText = `0.00 ${medida2}`;
    document.getElementById("diagonalCubo").innerText = `0.00 ${medida2}`;
    document.getElementById("volCub").innerText = `0.00 ${medida2}³`;
}
// ============================================================================== \\
const header = document.querySelector(".header");

let ultimoScroll = 0;

window.addEventListener("scroll", () => {
    let scrollAtual = window.pageYOffset;

    if (scrollAtual > ultimoScroll && scrollAtual > 150) {
        header.classList.add("oculto");
    } else {
        header.classList.remove("oculto");
    }

    ultimoScroll = scrollAtual;
});
