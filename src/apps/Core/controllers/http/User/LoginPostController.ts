import { Controller } from "../../@types/Controller";
import { Request, Response } from "express";
import { LoginQuery } from "@Core/User/application/Login/LoginQuery";
import { QueryBus } from "@Shared/domain/QueryBus/QueryBus";
import { LoginResponse } from "@Core/User/application/Login/LoginResponse";
import { InvalidCredentials } from "@Core/User/domain/Errors/InvalidCredentials";


export class LoginPostController implements Controller {

    constructor(private readonly queryBus: QueryBus) { }

    async run(req: Request, res: Response): Promise<Response> {
        try {
            const { email, password } = req.body
            const result = await this.queryBus.ask<LoginResponse>(
                new LoginQuery(email, password)
            )
            return res.status(200).json(result.response)
        } catch (error) {
            if (error instanceof InvalidCredentials)
                return res.status(401).send()

            console.log(error)
            return res.status(500).send()
        }
    }
}