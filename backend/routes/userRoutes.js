const express = require("express")
const router = express.Router();

const { getusers, getuserbyId, updateuserprofile} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getuserbyId
)

router.get("/getusersbyId",
    authmiddleware,
    //authorizedrole("admin"),
    getuserbyId
)

router.patch("/getusersbyId",authmiddleware,authorizedrole("admin"),updateuserprofile)

module.exports = router;