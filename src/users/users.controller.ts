import { Controller, DefaultValuePipe, Get, Param, ParseFloatPipe, ParseIntPipe, Query } from '@nestjs/common';

@Controller('users')
export class UsersController {

    @Get(':id')
    getUser(@Param('id', ParseIntPipe) id: number, @Query('limit',new DefaultValuePipe(10), ParseIntPipe) limit: number){
        return {
            id,
            limit,
            type : typeof id
        }
    }
    @Get('price/:price')
    getPrice(@Param('price', ParseFloatPipe) price: number){
        return {
            price,
            type : typeof price
        }
    }

    // similarly we have parseBoolPipe, parseArrayPipe, parseEnumPipe, parseUUIDPipe, parseDatePipe, parseJSONPipe, DefaultValuePipe.


}
