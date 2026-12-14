/**
 * Backend de confirmaciones — Google Apps Script (script vinculado al Sheet).
 *
 * Escribe cada confirmación en la primera fila libre (desde la fila 3) del
 * rango B:J de la hoja indicada en SHEET_NAME:
 *   B Nombre y apellido | C Estado | D Abona | E Monto | F Puede
 *   G Acompañantes | H Nombre acompañantes | I Alimentación | J Comentarios
 */

var SHEET_NAME = "Confirmados"; // <-- poné acá el nombre exacto de tu hoja
var FIRST_ROW = 3;
var FIRST_COL = 2; // columna B

// Destinatario del aviso por mail (se envía desde la cuenta dueña del script).
var NOTIFY_EMAIL = "COMPLETAR@gmail.com";
var NOTIFY_SUBJECT = "Nueva confirmación de asistencia - Quince de Abi";
var NOTIFY_BODY =
  "Hola Lucas.\n" +
  "Se agregó un nuevo registro al Sheets de confirmados. Revisá este mismo para ver quién es.\n" +
  "Si ves algún error mandame WhatsApp.\n\n" +
  "¡Un saludo!\n" +
  "Tu amigo, el hombre araña.";

var MAX_NAME = 120;
var MAX_COMPANIONS = 300;
var MAX_DIET = 200;
var MAX_COMMENTS = 1000;

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    var fullName = clean_(data.fullName, MAX_NAME);
    if (!fullName) return json_(false, "Falta el nombre");

    var attending = data.attending === true;
    var row;

    if (!attending) {
      // No asiste: todo lo dependiente queda vacío.
      row = [fullName, "No asiste", "", "", "", "", "", "", clean_(data.comments, MAX_COMMENTS)];
    } else {
      var paysCard = data.paysCard === true;
      var amount = paysCard ? Number(data.amount) || 0 : "";
      var puede = paysCard ? (data.canPay === "Si" ? "Si" : "Necesito conversarlo") : "";

      var accompanied = data.accompanied === true;
      var companions = accompanied ? clean_(data.companions, MAX_COMPANIONS) : "";

      var diet = clean_(data.diet, 40);
      var dietDetails = clean_(data.dietDetails, MAX_DIET);
      var food = diet === "Otro" && dietDetails ? "Otro: " + dietDetails : diet;

      row = [
        fullName,
        "Asiste",
        paysCard ? "Si" : "No",
        amount,
        puede,
        accompanied ? "Lleva" : "No lleva",
        companions,
        food,
        clean_(data.comments, MAX_COMMENTS),
      ];
    }

    var sheet = getSheet_();
    var targetRow = nextRow_(sheet);
    sheet.getRange(targetRow, FIRST_COL, 1, row.length).setValues([row]);

    // El aviso nunca debe hacer fallar el registro ya guardado.
    try {
      MailApp.sendEmail(NOTIFY_EMAIL, NOTIFY_SUBJECT, NOTIFY_BODY);
    } catch (mailErr) {
      console.error(mailErr);
    }

    return json_(true, "Confirmación registrada");
  } catch (err) {
    console.error(err);
    return json_(false, "No se pudo registrar la confirmación");
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}

/** Primera fila libre en la columna B a partir de FIRST_ROW. */
function nextRow_(sheet) {
  var last = sheet.getLastRow();
  if (last < FIRST_ROW) return FIRST_ROW;
  var values = sheet.getRange(FIRST_ROW, FIRST_COL, last - FIRST_ROW + 1, 1).getValues();
  for (var i = values.length - 1; i >= 0; i--) {
    if (String(values[i][0]).trim() !== "") return FIRST_ROW + i + 1;
  }
  return FIRST_ROW;
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
}

/** Texto plano, recortado, y neutralizado contra inyección de fórmulas. */
function clean_(value, max) {
  var s = (value === null || value === undefined ? "" : String(value)).trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(success, message) {
  return ContentService.createTextOutput(JSON.stringify({ success: success, message: message }))
    .setMimeType(ContentService.MimeType.JSON);
}
