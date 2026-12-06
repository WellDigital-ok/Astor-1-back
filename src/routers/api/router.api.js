import { Router } from "express";
import { guestsRouter } from "./router.guests.js";
import { eventRouter } from "./router.event.js";
import { photosRouter } from "./router.photos.js";
import { authRouter } from "./router.auth.js";
import { mapsRouter } from "./router.maps.js";

export const apiRouter = Router();

apiRouter.use("/list", guestsRouter);
apiRouter.use("/event", eventRouter);
apiRouter.use("/photos", photosRouter);
apiRouter.use("/auth", authRouter);
apiRouter.use("/maps", mapsRouter);
