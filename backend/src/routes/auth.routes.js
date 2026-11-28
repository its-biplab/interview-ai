const {Router} = require("express")
const authController = require("../config/controller/auth.controller");
const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @description register new api
 */
authRouter.post("/register",authController.registerUserController)

module.exports = authRouter;