function formatDate(date) {
  if (!date) return "";
  const d = new Date(date);
  return d.toLocaleDateString("tr-TR");
}

function formatDateRange(start, end) {
  const startText = start ? formatDate(start) : "";
  const endText = end ? formatDate(end) : "Devam ediyor";
  return startText + " - " + endText;
}

module.exports = {
  formatDate,
  formatDateRange,
};