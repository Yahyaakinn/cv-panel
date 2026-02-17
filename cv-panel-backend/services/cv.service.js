const fs = require("fs");
const path = require("path");

const STORAGE_PATH = path.join(__dirname, "../storage/cvs.json");

/**
 * CV kaydet (şimdilik JSON dosyaya)
 */
function saveCV(cvData) {
  let cvs = [];

  if (fs.existsSync(STORAGE_PATH)) {
    const raw = fs.readFileSync(STORAGE_PATH, "utf-8");
    cvs = JSON.parse(raw || "[]");
  }

  const newCV = {
    id: Date.now().toString(),
    ...cvData,
    createdAt: new Date().toISOString(),
  };

  cvs.push(newCV);

  fs.writeFileSync(STORAGE_PATH, JSON.stringify(cvs, null, 2));

  return newCV;
}

/**
 * CV doğrulama (basic)
 */
function validateCV(cvData) {
  if (!cvData) return false;
  if (!cvData.fullName) return false;
  if (!cvData.email) return false;

  return true;
}

module.exports = {
  saveCV,
  validateCV,
};