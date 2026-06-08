import { BookDeleteController } from '@Apps/Core/controllers/http/Book/BookDeleteController'
import DI from '@Apps/Core/dependencyInjection/DI'
import { Request, Response, Router } from 'express'
import { AuthMiddleware } from '@Apps/Core/middleware/AuthMiddleware'

export const register = (router: Router) => {
    const middleware = DI.getInstance().resolve<AuthMiddleware>('Apps.Core.Middleware.AuthMiddleware')
    const controller = DI.getInstance().resolve<BookDeleteController>('Apps.Core.Controllers.BookDeleteController')
    router.delete('/v1/books/:id', middleware.run, (req: Request, res: Response) => controller.run(req, res))
}
