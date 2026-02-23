const router = require("express").Router();
const UserController = require("../controllers/user.controller");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

router.get("/", auth, role(["admin"]), UserController.getAll);
router.get("/:id", auth, UserController.getOne);
router.put("/:id", auth, UserController.update);
router.delete("/:id", auth, role(["admin"]), UserController.delete);

module.exports = router;