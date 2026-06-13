let config = {
fonte:16,
tema:"light",
contraste:false
};

function abrirMenu(){
let m=document.getElementById("menuLateral");
m.style.right = (m.style.right==="0px")?"-300px":"0px";
}

function aumentarFonte(){
config.fonte++;
document.body.style.fontSize=config.fonte+"px";
}

function diminuirFonte(){
config.fonte=Math.max(12,config.fonte-1);
document.body.style.fontSize=config.fonte+"px";
}

function alternarTema(){
document.body.classList.toggle("dark");
}

function alternarContraste(){
document.body.style.filter =
document.body.style.filter==="contrast(1.3)" ? "none" : "contrast(1.3)";
}

// ===============================
// PÁGINAS COM TEXTOS PROFISSIONAIS
// ===============================

function abrirPagina(tipo){

let c=document.getElementById("conteudoPagina");

let paginas={

explorar:`
<h1>🔎 Explorar o Agro Forte</h1>
<p><b>O que é este projeto?</b></p>
<p>O Agro Forte é uma iniciativa que une tecnologia, sustentabilidade e inovação no agronegócio moderno.</p>

<p><b>O que será feito?</b></p>
<p>Serão implementadas soluções inteligentes para aumentar a produtividade agrícola sem agredir o meio ambiente.</p>

<p><b>Ideia principal:</b></p>
<p>Transformar o campo em um ambiente tecnológico, eficiente e sustentável.</p>
`,

agua:`
<h1>💧 Uso Consciente da Água</h1>

<p><b>O que é?</b></p>
<p>É o uso inteligente dos recursos hídricos para evitar desperdícios na agricultura.</p>

<p><b>O que será feito?</b></p>
<p>Aplicação de sensores de irrigação automática e monitoramento em tempo real da umidade do solo.</p>

<p><b>Impacto:</b></p>
<p>Redução de até 40% do consumo de água nas plantações.</p>
`,

energia:`
<h1>☀️ Energia Solar no Campo</h1>

<p><b>Ideia:</b></p>
<p>Utilizar energia solar para alimentar sistemas agrícolas.</p>

<p><b>O que será feito?</b></p>
<p>Instalação de painéis solares em fazendas para reduzir custos energéticos.</p>

<p><b>Impacto:</b></p>
<p>Redução de emissão de carbono e independência energética.</p>
`,

reflorestamento:`
<h1>🌳 Reflorestamento</h1>

<p><b>O que é?</b></p>
<p>Recuperação de áreas degradadas com plantio de árvores nativas.</p>

<p><b>O que será feito?</b></p>
<p>Projetos de reflorestamento em áreas agrícolas improdutivas.</p>

<p><b>Impacto:</b></p>
<p>Melhoria do solo, aumento da biodiversidade e equilíbrio climático.</p>
`,

iot:`
<h1>📡 IoT no Agronegócio</h1>

<p><b>O que é?</b></p>
<p>Internet das Coisas aplicada no campo para monitoramento inteligente.</p>

<p><b>O que será feito?</b></p>
<p>Sensores espalhados nas plantações para medir clima, solo e produtividade.</p>

<p><b>Impacto:</b></p>
<p>Tomada de decisões mais rápidas e precisas, aumentando a eficiência.</p>
`,

drones:`
<h1>🚜 Drones Agrícolas</h1>

<p><b>O que é?</b></p>
<p>Drones usados para monitorar e analisar plantações.</p>

<p><b>O que será feito?</b></p>
<p>Mapeamento aéreo das lavouras e aplicação localizada de insumos.</p>

<p><b>Impacto:</b></p>
<p>Redução de custos e aumento da produtividade.</p>
`,

agricultura:`
<h1>🌾 Agricultura Inteligente</h1>

<p><b>O que é?</b></p>
<p>Uso de tecnologia para otimizar a produção agrícola.</p>

<p><b>O que será feito?</b></p>
<p>Automação de processos e análise de dados no campo.</p>

<p><b>Impacto:</b></p>
<p>Produção mais eficiente e sustentável.</p>
`

};

c.innerHTML=paginas[tipo] || "<h1>Página não encontrada</h1>";

document.getElementById("overlay").style.display="flex";
}

function fecharPagina(){
document.getElementById("overlay").style.display="none";
}