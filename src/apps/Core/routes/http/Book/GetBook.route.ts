import { Request, Response, Router } from 'express'
import DI from '@Apps/Core/dependencyInjection/DI'
import { BookGetController } from '@Apps/Core/controllers/http/Book/BookGetController'

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<BookGetController>('Apps.Core.Controllers.BookGetController')
  router.get('/v1/books/:id', (req: Request, res: Response) => controller.run(req, res))
}
