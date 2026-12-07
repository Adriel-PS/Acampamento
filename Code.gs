/**
 * Google Apps Script para receber inscrições via HTTP POST
 * e salvar na aba "Inscritos" da planilha ativa.
 */

function doPost(e) {
  try {
    var data = parseRequestData_(e);

    var nome = (data.nome || "").toString().trim();
    var numero = (data.numero || "").toString().trim();
    var idade = Number(data.idade);
    var formaPagamento = (data.formaPagamento || "").toString().trim();
    var temCarro = (data.temCarro || "").toString().trim();

    if (!nome || !numero || isNaN(idade) || !formaPagamento || !temCarro) {
      return createJsonResponse_({
        status: "error",
        message: "Campos obrigatórios ausentes ou inválidos."
      });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Inscritos");

    if (!sheet) {
      return createJsonResponse_({
        status: "error",
        message: 'Aba "Inscritos" não encontrada na planilha.'
      });
    }

    sheet.appendRow([
      new Date(),
      nome,
      numero,
      Number(idade),
      formaPagamento,
      temCarro
    ]);

    return createJsonResponse_({
      status: "success",
      message: "Inscrição registrada com sucesso!"
    });
  } catch (err) {
    return createJsonResponse_({
      status: "error",
      message: "Erro ao processar inscrição: " + err.message
    });
  }
}

/**
 * Extrai os dados enviados via JSON ou FormData (x-www-form-urlencoded / multipart).
 */
function parseRequestData_(e) {
  if (!e) {
    return {};
  }

  // Caso venha como JSON no corpo da requisição (application/json ou text/plain)
  if (e.postData && e.postData.contents) {
    var contents = e.postData.contents.trim();
    if (contents.charAt(0) === "{") {
      try {
        return JSON.parse(contents);
      } catch (parseErr) {
        // Segue para fallback em e.parameter
      }
    }
  }

  // Caso venha como FormData / parâmetros de formulário
  if (e.parameter) {
    return e.parameter;
  }

  return {};
}

/**
 * Retorna resposta JSON compatível com requisições fetch sem bloqueio de CORS.
 */
function createJsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
