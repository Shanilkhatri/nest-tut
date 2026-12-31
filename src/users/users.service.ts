import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    private users: CreateUserDto[] = [];

    createUser(createUserDto: CreateUserDto) {
        this.users.push(createUserDto);
        return { statusCode: 201, message: 'User created successfully', data: createUserDto };
    }
}
