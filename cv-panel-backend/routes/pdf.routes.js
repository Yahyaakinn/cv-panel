const express = require("express");
const { generatePdf } = require("../controllers/pdf.controller");

const router = express.Router();

router.post("/pdf", generatePdf);

module.exports = router;