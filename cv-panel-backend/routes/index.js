const express = require("express");

const cvRoutes = require("./cv.routes");
const pdfRoutes = require("./pdf.routes");
const paymentRoutes = require("./payment.routes");

const router = express.Router();

router.use("/cv", cvRoutes);
router.use("/pdf", pdfRoutes);
router.use("/payment", paymentRoutes);

module.exports = router;