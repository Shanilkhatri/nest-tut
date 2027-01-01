import { Controller, Get, NotFoundException, UseFilters } from '@nestjs/common';
import { HttpExceptionFilter } from 'src/common/filter/http-exception/http-exception.filter';

@Controller('users')
// @UseFilters(HttpExceptionFilter) // instead of using here we have used this same customer exception filter globally in main.ts file
export class UsersController {

    @Get()
    getUsers() {
        throw new NotFoundException('Users not found');
    }
}
