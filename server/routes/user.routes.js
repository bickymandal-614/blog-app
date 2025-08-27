import express from "express"
import { getAllAdmins, getMyDetails, loginCtrl, logoutCtrl, registerCtrl } from "../controllers/user.controller.js"
import { isAuthenticated } from "../middlewares/authMiddleware.js"

const router = express.Router()

router.post("/register",registerCtrl)
router.post("/login",loginCtrl)
router.get("/logout",isAuthenticated,logoutCtrl)
router.get("/admins",isAuthenticated,getAllAdmins)
router.get("/my-details",isAuthenticated,getMyDetails)

export default router