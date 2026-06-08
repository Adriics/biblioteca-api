import { BookPostController } from "@Apps/Core/controllers/http/Book/BookPostController";
import DI from "@Apps/Core/dependencyInjection/DI";
import { AuthMiddleware } from "@Apps/Core/middleware/AuthMiddleware";
import { Request, Response, Router } from "express";

export const register = (router: Router) => {

    const middleware = DI.getInstance().resolve<AuthMiddleware>('Apps.Core.Middleware.AuthMiddleware')
    const controller = DI.getInstance().resolve<BookPostController>('Apps.Core.Controllers.BookPostController')


    router.post('/v1/books', middleware.run, (req: Request, res: Response) => controller.run(req, res))

}