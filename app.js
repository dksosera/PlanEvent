const calculatorForm = document.querySelector("#pe-calculator-form");
const tipoEventoField = document.querySelector("#tipo-evento");
const convidadosField = document.querySelector("#convidados");
const localField = document.querySelector("#local");
const pacoteField = document.querySelector("#pacote");
const rangePersonalizacao = document.querySelector("#nivel-personalizacao");
const servicosInputs = Array.from(document.querySelectorAll('input[name="servicos"]'));
const summaryTipo = document.querySelector("#pe-summary-tipo");
const summaryConvidados = document.querySelector("#pe-summary-convidados");
const summaryLocal = document.querySelector("#pe-summary-local");
const summaryServicos = document.querySelector("#pe-summary-servicos");
const summaryPacote = document.querySelector("#pe-summary-pacote");
const summaryTotal = document.querySelector("#pe-summary-total-value");
const heroEstimate = document.querySelector("#pe-hero-estimate-value");
const navToggle = document.querySelector(".pe-nav-toggle");
const navElement = document.querySelector(".pe-nav");
const whatsappFloat = document.querySelector(".pe-whatsapp-float");
const whatsappButton = document.querySelector("#pe-whatsapp-button");
const pricingConfig = {
tipoEvento: {
casamento: 80,
corporativo: 65,
social: 55,
formatura: 70
},
local: {
"salão": 1,
"ao-ar-livre": 1.15,
"espaco-premium": 1.3,
corporativo: 1.25
},
servicos: {
decoracao: 18,
buffet: 85,
"dj-banda": 20,
fotografia: 12,
iluminacao: 8,
mobiliario: 10
},
pacote: {
start: 0.9,
plus: 1.1,
prime: 1.35
},
personalizacao: {
0: 0.9,
1: 1,
2: 1.15
}
};
function formatCurrency(value) {
return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}
function calculateEstimate() {
const tipoEvento = tipoEventoField.value;
const convidados = parseInt(convidadosField.value || "0", 10);
const local = localField.value;
const pacote = pacoteField.value;
const nivelPersonalizacao = parseInt(rangePersonalizacao.value, 10);
const selecionados = servicosInputs.filter(input => input.checked).map(input => input.value);
const basePorPessoa = pricingConfig.tipoEvento[tipoEvento] || 60;
let base = basePorPessoa * Math.max(convidados, 10);
let multiplicadorLocal = pricingConfig.local[local] || 1;
base *= multiplicadorLocal;
let servicosTotal = 0;
selecionados.forEach(servico => {
const valor = pricingConfig.servicos[servico] || 0;
servicosTotal += valor * Math.max(convidados, 10);
});
let subtotal = base + servicosTotal;
const multiplicadorPacote = pricingConfig.pacote[pacote] || 1;
const multiplicadorPersonalizacao = pricingConfig.personalizacao[nivelPersonalizacao] || 1;
let total = subtotal * multiplicadorPacote * multiplicadorPersonalizacao;
if (total < 5000) {
total = 5000;
}
updateSummary({
tipoEvento,
convidados,
local,
servicos: selecionados,
pacote,
total
});
}
function updateSummary(data) {
const tiposLabel = {
casamento: "Casamento",
corporativo: "Corporativo",
social: "Aniversário / Social",
formatura: "Formatura"
};
const localLabel = {
"salão": "Salão de eventos",
"ao-ar-livre": "Ao ar livre",
"espaco-premium": "Espaço premium",
corporativo: "Centro corporativo"
};
const servicoLabel = {
decoracao: "Decoração",
buffet: "Buffet",
"dj-banda": "DJ/Banda",
fotografia: "Fotografia",
iluminacao: "Iluminação",
mobiliario: "Mobiliário"
};
const pacoteLabel = {
start: "Start",
plus: "Plus",
prime: "Prime"
};
summaryTipo.textContent = tiposLabel[data.tipoEvento] || data.tipoEvento;
summaryConvidados.textContent = data.convidados || 0;
summaryLocal.textContent = localLabel[data.local] || data.local;
if (data.servicos.length === 0) {
summaryServicos.textContent = "Sem serviços adicionais selecionados";
} else {
summaryServicos.textContent = data.servicos.map(key => servicoLabel[key] || key).join(", ");
}
summaryPacote.textContent = pacoteLabel[data.pacote] || data.pacote;
summaryTotal.textContent = formatCurrency(data.total);
heroEstimate.textContent = formatCurrency(data.total);
}
function attachCalculatorListeners() {
if (!calculatorForm) {
return;
}
calculatorForm.addEventListener("input", () => {
calculateEstimate();
});
calculatorForm.addEventListener("change", () => {
calculateEstimate();
});
}
function setupSmoothScroll() {
const scrollButtons = Array.from(document.querySelectorAll("[data-scroll-to]"));
scrollButtons.forEach(button => {
button.addEventListener("click", () => {
const targetSelector = button.getAttribute("data-scroll-to");
if (!targetSelector) {
return;
}
const target = document.querySelector(targetSelector);
if (!target) {
return;
}
const rect = target.getBoundingClientRect();
const offsetTop = rect.top + window.scrollY - 80;
window.scrollTo({
top: offsetTop,
behavior: "smooth"
});
if (navElement && navElement.classList.contains("pe-nav-open")) {
navElement.classList.remove("pe-nav-open");
}
});
});
}
function setupNavToggle() {
if (!navToggle || !navElement) {
return;
}
navToggle.addEventListener("click", () => {
navElement.classList.toggle("pe-nav-open");
});
window.addEventListener("resize", () => {
if (window.innerWidth > 768) {
navElement.classList.remove("pe-nav-open");
}
});
}
function setupWhatsapp() {
if (!whatsappFloat || !whatsappButton) {
return;
}
const href = whatsappButton.getAttribute("href");
if (!href) {
return;
}
whatsappFloat.addEventListener("click", () => {
window.open(href, "_blank", "noopener,noreferrer");
});
}
document.addEventListener("DOMContentLoaded", () => {
attachCalculatorListeners();
setupSmoothScroll();
setupNavToggle();
setupWhatsapp();
calculateEstimate();
});

