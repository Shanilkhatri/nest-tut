import { Controller, Get, Param } from '@nestjs/common';

@Controller('users')
export class UsersController {

    @Get()
    getUsers(): string {
        return 'List of users';
    }

    @Get('profile')
    getUserProfile(): string {
        return 'User profile';
    }

    @Get(':id')
    getUser(@Param('id') id: string): string {
        return `User with ID: ${id}`;
    }
}
