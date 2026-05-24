import { Router, type IRouter } from "express";
import healthRouter from "./health";
import profilesRouter from "./profiles";
import rationaleRouter from "./rationale";

const router: IRouter = Router();

router.use(healthRouter);
router.use(profilesRouter);
router.use(rationaleRouter);

export default router;
