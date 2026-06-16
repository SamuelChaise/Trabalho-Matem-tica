
const questoes = [
  ["1. Um sólido geométrico é classificado como paralelepípedo quando:", 
   "A) ele possui faces opostas paralelas.", "B) ele é um prisma, independentemente da sua base.", "C) ele possui uma face no formato de um paralelogramo.", "D) ele possui todas as faces formadas por paralelogramos.","E) ele possui todas as faces no formato de quadrados."
  ,"d","Alternativa D. Para que um sólido geométrico seja considerado um paralelepípedo, é necessário que todas as suas faces sejam paralelogramos."
  ],

  ["2. Um recipiente de madeira será construído no formato de um paralelepípedo retangular, com 7 metros de largura, 4 metros de comprimento e 2 metros de altura. Sabendo que serão gastos R$ 32,00 por metro quadrado desse recipiente, o valor necessário para a sua fabricação será de:"
    ,"A) R$ 3200,00", "B) R$ 3500,00", "C) R$ 5000,00", "D) R$ 6400,00", "E) R$ 7200,00"
  ,"a","Alternativa A. Calculando a área total: AT = 2·(7·4 + 7·2 + 4·2) = 2·(28 + 14 + 8) = 2·50 = 100 m². Sabendo que a área total é de 100 m², o valor gasto será de 100·32 = R$ 3200,00."],

  ["3. A diagonal de um paralelepípedo retângulo é de 12,5 cm. Considerando que a sua largura é de 6 cm e que o seu comprimento é de 8 cm, qual é a medida da altura?"
    , "A) 7,0 cm", "B) 7,5 cm", "C) 8,0 cm", "D) 8,5 cm", "E) 9,5 cm"
  ,"b","Alternativa B. Se a diagonal é de 12,5 cm, temos: d² = a² + b² + c². Então: 12,5² = 6² + 8² + c². 156,25 = 36 + 64 + c². 156,25 = 100 + c². c² = 56,25. c = √56,25 = 7,5 cm."],

  ["4. Uma caixa de presentes foi revestida com um papel para aprimorar sua decoração. Sabendo que cada centímetro quadrado desse papel custa R$ 0,10, quanto foi pago para revestir essa caixa, sabendo que não é necessário revestir sua tampa e que ela tem formato de cubo de aresta igual a 20 cm?",
      "A) R$ 100,00", "B) R$ 140,00", "C) R$ 200,00", "D) R$ 240,00","E) R$ 300,00"
    ,"c","Alternativa C. Como não é necessário revestir a tampa, a área será dada por A = 5·l². Substituindo a aresta: A = 5·20² = 5·400 = 2000 cm². Como cada cm² custa R$ 0,10, temos: 2000·0,10 = R$ 200,00."
  ],

  ["5. Qual a diferença entre as áreas de dois cubos que possuem arestas iguais a 10 e a 25 cm, respectivamente?"
    ,"A) 3150 cm²","B) 3250 cm²","C) 3350 cm²","D) 3450 cm²","E) 3550 cm²"
  ,"a","Alternativa A. A área de um cubo é dada por A = 6·l². Para o primeiro cubo: A₁ = 6·10² = 600 cm². Para o segundo cubo: A₂ = 6·25² = 3750 cm². A diferença é: 3750 − 600 = 3150 cm²."
  ],

  ['(ENEM - 2020) Num recipiente com a forma de paralelepípedo reto-retângulo, colocou-se água até a altura de 8 cm e um objeto, que ficou flutuando na superfície da água. Para retirar o objeto de dentro do recipiente, a altura da coluna de água deve ser de, pelo menos, 15 cm. Para a coluna de água chegar até essa altura, é necessário colocar dentro do recipiente bolinhas de volume igual a 6 cm³ cada, que ficarão totalmente submersas. O número mínimo de bolinhas necessárias para que se possa retirar o objeto que flutua na água, seguindo as instruções dadas, é de:' ,
      "../img/imagemQuestao.png.jpeg","A) 14, ","B) 16", "C) 18", "D) 30", "E) 34"
    ,"a","Alternativa A. A altura da água deve aumentar de 8 cm para 15 cm, ou seja, 7 cm. Pela figura, a base do recipiente mede 3 cm × 4 cm, logo sua área é 12 cm². O volume necessário para elevar a água em 7 cm é 12 · 7 = 84 cm³. Como cada bolinha tem volume de 6 cm³, serão necessárias 84 ÷ 6 = 14 bolinhas. Portanto, o número mínimo de bolinhas necessárias é 14."
  ],

   [
"(ENEM - 2010) Um porta-lápis de madeira foi construído no formato cúbico. O cubo maior tem aresta de 12 cm e o cubo interno (vazio) tem aresta de 8 cm. O volume de madeira utilizado na confecção desse objeto foi de:",
"A) 448 cm³",
"B) 896 cm³",
"C) 1216 cm³",
"D) 1728 cm³",
"E) 2304 cm³",
"c",
"Alternativa C. O volume do cubo maior é 12³ = 1728 cm³. O volume do cubo interno é 8³ = 512 cm³. O volume de madeira utilizado é a diferença entre os volumes: 1728 − 512 = 1216 cm³."
],

[
"(ENEM - 2013) Uma caixa de papelão em formato de paralelepípedo reto-retângulo tem dimensões internas de 30 cm de comprimento, 20 cm de largura e 10 cm de altura. Para reforçar a embalagem, será necessário revestir totalmente sua parte externa com papel. A quantidade mínima de papel necessária para revestir totalmente essa caixa é:",
"A) 1000 cm²",
"B) 1400 cm²",
"C) 1600 cm²",
"D) 2200 cm²",
"E) 2600 cm²",
"d",
"Alternativa D. A área total do paralelepípedo é dada por AT = 2(ab + ac + bc). Substituindo os valores: AT = 2(30·20 + 30·10 + 20·10) = 2(600 + 300 + 200) = 2·1100 = 2200 cm²."
],

[
"(ENEM - 2012 adaptado) Um reservatório de água tem formato cúbico e capacidade máxima de 27 000 litros. Sabendo que 1 litro equivale a 1000 cm³, qual é a medida da aresta desse cubo?",
"A) 100 cm",
"B) 200 cm",
"C) 250 cm",
"D) 300 cm",
"E) 400 cm",
"d",
"Alternativa D. A capacidade é de 27000 litros. Como 1 litro = 1000 cm³, o volume do cubo é 27000000 cm³. Utilizando V = a³, temos: a = ∛27000000 = 300 cm. Portanto, a aresta do cubo mede 300 cm."
],

["(ENEM - 2010) Uma fábrica produz barras de chocolates no formato de paralelepipedos e de cubos, com o mesmo volume. As arestas da barra de chocolate no formato de paralelepipedo medem 3 cm de largura, 18 cm de comprimento e 4 cm de espessura. Analisando as características das figuras geométricas descritas, a medida das arestas dos chocolates que têm o formato de cubo é igual a:"
 ,"A) 5 cm", 
  "B) 6 cm", 
  "C) 12 cm",
  "D) 24 cm", 
  "E) 25 cm",
  "b",
  "Alternativa B. O volume da barra de chocolate em formato de paralelepípedo é 18 \cdot 3 \cdot 4 = 216 cm³. Como o chocolate em formato de cubo tem o mesmo volume, sua aresta deve satisfazer a^3 = 216. Como 6^3 = 216, a medida da aresta do cubo é 6 cm. Portanto, a alternativa correta é B (6 cm)."
],

];
const respostas = [];
const resolucoes = [];


function quiz(){

const rodape = document.querySelector(".rodape");
rodape.style.display = "block";

const quiz = document.getElementById("quiz");
quiz.textContent = "";





for (let i = 0; i < questoes.length; i++) {

  const div = document.createElement("div");
  div.style.width = "800px";
  div.style.margin = "20px auto";
  div.style.padding = "20px";
  div.style.border = "2px solid black";
  div.style.borderRadius = "10px";
  div.style.boxShadow = "0px 0px 10px rgba(0,0,0,0.2)";
  div.style.background = "transparent";

  const p = document.createElement("p");
  p.textContent = questoes[i][0];
  p.style.textAlign = "left";
  p.style.fontWeight = "bold";

  div.appendChild(p);

  for (let j = 1; j < questoes[i].length; j++) {

  
    if (
        questoes[i][j].endsWith(".png") ||
        questoes[i][j].endsWith(".jpg") ||
        questoes[i][j].endsWith(".jpeg")
      ) {

    const img = document.createElement("img");
    img.src = questoes[i][j];
    img.style.width = "300px";
    img.style.display = "block";
    img.style.margin = "0 auto";

    div.appendChild(img);

    if (questoes[i].length === 9) {

       respostas.push(questoes[i][7]);
       resolucoes.push(questoes[i][8]);

       }

    }
    else if (j == 6 && questoes[i].length !== 9) {

       respostas.push(questoes[i][j]);

    }
    else if (j == 7 && questoes[i].length !== 9) {

        resolucoes.push(questoes[i][j]);

  }
    else {

    if (questoes[i].length === 9 && (j === 7 || j === 8)) {
      
        continue;
    }

    const alt = document.createElement("p");
    alt.textContent = questoes[i][j];

    alt.style.textAlign = "left";
    alt.style.margin = "2px 0";

    div.appendChild(alt);
    }
  }


  const input = document.createElement("input");
  input.type = "text";
  input.maxLength = 1;
  input.placeholder = "Digite A, B, C, D ou E";
  input.name = "q" + i;

  input.style.background = "transparent";
  input.style.border = "2px solid rgb(5, 138, 45)";
  input.style.padding = "5px";
  input.style.outline = "none";
  input.style.width = "60px";

  const confirmar = document.createElement("button");
  confirmar.textContent = "Confirmar";
  confirmar.style.fontSize = "10px";
  confirmar.style.cursor = "pointer";
  confirmar.style.padding = "6px 10px";

  const resolucao = document.createElement("button");
  resolucao.textContent = "Ver resolução";
  resolucao.style.fontSize = "10px";
  resolucao.style.cursor = "pointer";
  resolucao.style.padding = "6px 10px";

  const linha = document.createElement("div");
  linha.style.display = "flex";
  linha.style.justifyContent = "center";
  linha.style.alignItems = "center";
  linha.style.gap = "10px";

  const br = document.createElement("br")
  const br2 = document.createElement("br")


  const linhaResp = document.createElement("div");
  linhaResp.style.display = "flex";
  linhaResp.style.justifyContent = "left";
  linhaResp.style.alignItems = "left";
  linhaResp.style.gap = "10px";
  linhaResp.style.fontSize = "15px";
  linhaResp.style.color = "black"
  linhaResp.style.width = "750px"
  linhaResp.style.margin = "1px auto";
  linhaResp.style.padding = "20px";
  linhaResp.style.backgroundColor = "white"
  linhaResp.style.display = "none"

  linha.appendChild(input);
  linha.appendChild(confirmar);
  linha.appendChild(resolucao);
  linha.appendChild(br2)

  let divResposta = document.createElement("div");

  divResposta.style.textAlign = "center";
  divResposta.style.fontSize = "18px";
  divResposta.style.display = "block";


  confirmar.addEventListener("click", function () {
    if (input.value.trim().toLowerCase() === respostas[i]) {

      divResposta.textContent = "";
      divResposta.style.display = "block";
      divResposta.style.color = "rgb(5, 138, 45)"
      divResposta.innerText = `Parabéns! A resposta está correta.`

     
      
      div.appendChild(divResposta);
      
    } else if (!["a", "b", "c", "d", "e"].includes(input.value.trim().toLowerCase())) {

      divResposta.textContent = "";
      divResposta.style.display = "block";
      divResposta.style.color = "rgb(138, 5, 5)"
      divResposta.innerText = `Digite apenas A, B, C, D ou E!`
      
      div.appendChild(divResposta);
      
        return;
        
    }
      else {

      divResposta.textContent = "";
      divResposta.display= "block";
      divResposta.style.color = "rgb(138, 5, 5)"
      divResposta.innerText = `Você errou! Clique em "Ver resolução" para ver a resposta certa.`
      
        div.appendChild(divResposta);

    }
})

    
  resolucao.addEventListener("click", function(){

    
    const p = document.createElement("p");

    linhaResp.textContent === ""

    if(linhaResp.style.display === "none"){

      linhaResp.style.display = "block";
      resolucao.textContent = "Ocultar resolução";
      linhaResp.textContent = resolucoes[i];


    }
    else{


    linhaResp.style.display = "none";
    divResposta.style.display = "none"
    resolucao.textContent = "Ver resolução";

    
    }

    

    linhaResp.appendChild(p)
    
  

  })


  div.appendChild(br)
  div.appendChild(linha);
  div.appendChild(linhaResp);
  quiz.appendChild(div);
}

}

function enem(){

const rodape = document.querySelector(".rodape");
rodape.style.display = "block";

const respostas1 = [];
const resolucoes1 = [];


const enemFilter = questoes.filter(q=> q[0].startsWith("(ENEM"))
const quiz = document.getElementById("quiz");

quiz.textContent = "";

for (let i = 0; i < enemFilter.length; i++) {

  const div = document.createElement("div");

  // 📦 CAIXA PRINCIPAL (centralizada)
  div.style.width = "800px";
  div.style.margin = "20px auto";
  div.style.padding = "20px";
  div.style.border = "2px solid black";
  div.style.borderRadius = "10px";
  div.style.boxShadow = "0px 0px 10px rgba(0,0,0,0.2)";
  div.style.background = "transparent";

  const p = document.createElement("p");
  p.textContent = enemFilter[i][0];
  p.style.textAlign = "left";
  p.style.fontWeight = "bold";
  div.appendChild(p);

  for (let j = 1; j < enemFilter[i].length; j++) {

      if (
        enemFilter[i][j].endsWith(".png") ||
        enemFilter[i][j].endsWith(".jpg") ||
        enemFilter[i][j].endsWith(".jpeg")
    ) {

        const img = document.createElement("img");
        img.src = enemFilter[i][j];
        img.style.width = "300px";
        img.style.display = "block";
        img.style.margin = "0 auto";

        div.appendChild(img);
    }
    else {

        // não mostrar resposta nem resolução
        if (enemFilter[i].length === 9 && (j === 7 || j === 8)) {

            if(j===7){

              respostas1.push(enemFilter[i][j])

            }
            else if(j===8){

             resolucoes1.push(enemFilter[i][j])
              
            }
            continue;
        }

        if (enemFilter[i].length !== 9 && (j === 6 || j === 7)) {
          
            if(j===6){

              respostas1.push(enemFilter[i][j])

            }
            else if(j===7){

             resolucoes1.push(enemFilter[i][j])
              
            }
            continue;
        }

        const alt = document.createElement("p");
        alt.textContent = enemFilter[i][j];
        alt.style.textAlign = "left";
        alt.style.margin = "2px 0";

        div.appendChild(alt);
    }



  }

  const input = document.createElement("input");
  input.type = "text";
  input.maxLength = 1;
  input.placeholder = "Digite A, B, C, D ou E";
  input.name = "q" + i;

  input.style.background = "transparent";
  input.style.border = "2px solid rgb(5, 138, 45)";
  input.style.padding = "5px";
  input.style.outline = "none";
  input.style.width = "60px";

  const confirmar = document.createElement("button");
  confirmar.textContent = "Confirmar";
  confirmar.style.fontSize = "10px";
  confirmar.style.cursor = "pointer";
  confirmar.style.padding = "6px 10px";

  const resolucao = document.createElement("button");
  resolucao.textContent = "Ver resolução";
  resolucao.style.fontSize = "10px";
  resolucao.style.cursor = "pointer";
  resolucao.style.padding = "6px 10px";

  const linha = document.createElement("div");
  linha.style.display = "flex";
  linha.style.justifyContent = "center";
  linha.style.alignItems = "center";
  linha.style.gap = "10px";

  const br = document.createElement("br")
  const br2 = document.createElement("br")


  const linhaResp = document.createElement("div");
  linhaResp.style.display = "flex";
  linhaResp.style.justifyContent = "left";
  linhaResp.style.alignItems = "left";
  linhaResp.style.gap = "10px";
  linhaResp.style.fontSize = "15px";
  linhaResp.style.color = "black"
  linhaResp.style.width = "750px"
  linhaResp.style.margin = "1px auto";
  linhaResp.style.padding = "20px";
  linhaResp.style.backgroundColor = "white"
  linhaResp.style.display = "none"

  linha.appendChild(input);
  linha.appendChild(confirmar);
  linha.appendChild(resolucao);
  linha.appendChild(br2)

  let divResposta = document.createElement("div");

  divResposta.style.textAlign = "center";
  divResposta.style.fontSize = "18px";


  confirmar.addEventListener("click", function () {

    const respostaUsuario = input.value.trim().toLowerCase();

    divResposta.style.display = "block";

    if (!["a", "b", "c", "d", "e"].includes(respostaUsuario)) {

        divResposta.style.color = "rgb(138, 5, 5)";
        divResposta.innerText = "Digite apenas A, B, C, D ou E!";

    }
    else if (respostaUsuario === respostas1[i]) {

        divResposta.style.color = "rgb(5, 138, 45)";
        divResposta.innerText = "Parabéns! A resposta está correta.";

    }
    else {

        divResposta.style.color = "rgb(138, 5, 5)";
        divResposta.innerText =
            'Você errou! Clique em "Ver resolução" para ver a resposta certa.';
    }

    div.appendChild(divResposta);

});
    
  resolucao.addEventListener("click", function () {

    if (linhaResp.style.display === "none") {

        linhaResp.style.display = "block";
        resolucao.textContent = "Ocultar resolução";

        linhaResp.textContent = resolucoes1[i];

    }
    else {

        linhaResp.style.display = "none";

        resolucao.textContent = "Ver resolução";
    }

});


  div.appendChild(br)
  div.appendChild(linha);
  div.appendChild(linhaResp);
  quiz.appendChild(div);
}
 console.log(enemFilter)





}

console.log(respostas)
console.log(resolucoes)