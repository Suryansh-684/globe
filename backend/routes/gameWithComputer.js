const express = require("express");
const router = express.Router();
const gameWithComputerController = require("../controllers/gameWithComputerController");

router.post("/validate", gameWithComputerController.validateInput);
router.get("/computer-move/:letter", gameWithComputerController.getComputerMove);
router.post("/reset", gameWithComputerController.resetGame);
router.get("/location/:name", gameWithComputerController.getLocationCoordinates);

module.exports = router;
