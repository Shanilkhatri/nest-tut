import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import { UsersService } from './users.service';
import { type Response } from 'express';

interface CreateUserDto {
    name: string;
    email: string;
    password: string;
}
@Controller('users')
export class UsersController {

    constructor(private readonly usersService: UsersService) {}

    @Post()
    async createUser(@Body() body: CreateUserDto) {
        console.log('Creating user with data:', body);
        return body
    }

    // custom response
    // type 1

    @Get('custom1')
    async getCustom1() {
        return { message: 'Custom response 1' };
    }

    // type 2
    @Get('custom2')
    async getCustom2(@Res() res: Response) {
        
        res.status(200).json({ message: 'Custom response 2' });
    }
}
