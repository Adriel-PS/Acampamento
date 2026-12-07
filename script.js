const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwkr-RdSnsHgHn51lmypQP9c8pQ4cnPMVi_w-E-Dk0BeEjile0L6_JB_TBFPyVUisvb/exec";

const form = document.getElementById("registrationForm");
const submitBtn = document.getElementById("submitBtn");
const numeroInput = document.getElementById("numero");
const errorAlert = document.getElementById("errorAlert");
const successBox = document.getElementById("successBox");
const successMessage = document.getElementById("successMessage");
const newRegistrationBtn = document.getElementById("newRegistrationBtn");

const DEFAULT_BTN_TEXT = submitBtn.textContent.trim();

/**
 * Máscara simples de telefone brasileiro (DDD + número).
 */
function formatPhone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

numeroInput.addEventListener("input", (event) => {
  event.target.value = formatPhone(event.target.value);
});

function showError(message) {
  errorAlert.textContent = message;
  errorAlert.hidden = false;
}

function hideError() {
  errorAlert.textContent = "";
  errorAlert.hidden = true;
}

function setSubmitting(isSubmitting) {
  submitBtn.disabled = isSubmitting;
  submitBtn.textContent = isSubmitting ? "Enviando..." : DEFAULT_BTN_TEXT;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  hideError();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const phoneDigits = numeroInput.value.replace(/\D/g, "");
  if (phoneDigits.length < 10) {
    showError("Informe um número de WhatsApp válido com DDD.");
    numeroInput.focus();
    return;
  }

  if (!SCRIPT_URL || SCRIPT_URL.includes("COLE_AQUI")) {
    showError("URL do Google Apps Script não configurada no arquivo script.js.");
    return;
  }

  const formData = new FormData(form);
  const payload = {
    nome: formData.get("nome").toString().trim(),
    numero: formData.get("numero").toString().trim(),
    idade: Number(formData.get("idade")),
    formaPagamento: formData.get("formaPagamento").toString(),
    temCarro: formData.get("temCarro").toString(),
  };

  setSubmitting(true);

  try {
    // text/plain evita requisição preflight OPTIONS (CORS) no Google Apps Script
    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Erro HTTP ${response.status}`);
    }

    const result = await response.json();

    if (result.status !== "success") {
      throw new Error(result.message || "Não foi possível concluir a inscrição.");
    }

    form.reset();
    form.hidden = true;
    successMessage.textContent = `Inscrição de ${payload.nome} registrada com sucesso! Nos vemos no sítio.`;
    successBox.hidden = false;
  } catch (error) {
    showError(
      error.message ||
      "Ocorreu um erro ao enviar sua inscrição. Tente novamente em instantes."
    );
  } finally {
    setSubmitting(false);
  }
});

newRegistrationBtn.addEventListener("click", () => {
  successBox.hidden = true;
  form.hidden = false;
  hideError();
});
