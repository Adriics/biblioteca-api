import { Request, Response, Router } from 'express'
import DI from '@Apps/Core/dependencyInjection/DI'
import { BooksGetController } from '@Apps/Core/controllers/http/Book/BooksGetController'

export const register = (router: Router) => {
    const controller = DI.getInstance().resolve<BooksGetController>('Apps.Core.Controllers.BooksGetController')
    router.get('/v1/books', (req: Request, res: Response) => controller.run(req, res))
}