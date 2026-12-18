// Serves the form page with spending types injected from the sheet
function doGet() {
  return HtmlService.createTemplateFromFile("index")
    .evaluate()
    .setTitle("帳本任意門")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

// Called from the page via google.script.run
function addSpending(input) {
  const date = String((input && input.date) || "").trim();
  const category = String((input && input.category) || "").trim();
  const description = String((input && input.description) || "").trim();
  const amount = Number(input && input.amount);
  const oneTime = input && input.oneTime === true;
  const unexpected = input && input.unexpected === true;

  const ss = SpreadsheetApp.getActive();
  const sheet = ss.getSheets()[0]; // Recording tab will always stay at the first
  const values = [
    date,
    category,
    safeText(description),
    amount,
    oneTime,
    unexpected,
  ];
  const i = getNextRowIndex(sheet);
  if (i) {
    sheet.getRange(i, 1, 1, 6).setValues([values]);
  } else {
    sheet.appendRow(values);
  }

  return {
    date,
    category,
    description,
    amount,
    oneTime,
    unexpected,
  };
}

function getNextRowIndex(sheet) {
  const last = sheet.getLastRow();
  if (last === 0) return null;
  const rows = sheet.getRange(1, 1, last, 6).getValues();
  const isEmpty = (v) => v === null || String(v).trim() === "";
  const i = rows.findIndex(
    ([a, b, c, d, e, f]) =>
      [a, b, c, d].every(isEmpty) && ![e, f].some(isEmpty), // oneTime and unexpected cells are pre-set with checkbox
  );
  return i === -1 ? null : i + 1;
}

// Stops text starting with = + - @ from being read as a formula
function safeText(s) {
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
