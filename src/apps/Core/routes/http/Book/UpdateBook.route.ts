import { Request, Response, Router } from 'express'
import DI from '@Apps/Core/dependencyInjection/DI'
import { AuthMiddleware } from '@Apps/Core/middleware/AuthMiddleware'
import { BookUpdateController } from '@Apps/Core/controllers/http/Book/BookUpdateController'

export const register = (router: Router) => {
    const middleware = DI.getInstance().resolve<AuthMiddleware>('Apps.Core.Middleware.AuthMiddleware')
    const controller = DI.getInstance().resolve<BookUpdateController>('Apps.Core.Controllers.BookUpdateController')

    router.put('/v1/books/:id', middleware.run, (req: Request, res: Response) => controller.run(req, res))
}
