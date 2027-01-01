import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import {UppercasePipe} from '../uppercase/uppercase.pipe';
import { AgePipe } from 'src/age/age.pipe';
@Controller('users')
export class UsersController {

    @Get(':name')
    getUserName(@Param('name', UppercasePipe) name: string): string {
        return `Hello, ${name}!`;
    }

    @Get('age/:age')
    isAdult(@Param('age', ParseIntPipe, AgePipe) age: number): string {
        if (age < 18) {
            return 'You are not an adult.';
        } else {
            return 'You are an adult.';
        }
    }
}
