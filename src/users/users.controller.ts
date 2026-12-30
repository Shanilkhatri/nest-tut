import { Controller, Get, Param, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {

    constructor(private userService: UsersService) {}

    @Get()
    findAll(): string {
        return this.userService.findAll();
    }

    @Get('profile')
    getProfile(
        @Query('name') name: string,
        @Query('age') age: number
    
    ): string {
        return `This action returns the profile of ${name}, who is ${age} years old.`;
    }
    // :id is just a placeholder for the actual id value that will be passed in the request URL.
    @Get(':id')
    findOne(@Param('id') id: string): string {
        return `This action returns a #${id} user`;
    }


    @Post()
    create(): string {
        return 'This action adds a new user';
    }
}
