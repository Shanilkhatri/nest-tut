import { IsAlphanumeric, IsEmail, IsNotEmpty, IsNumber, IsString, MinLength } from "class-validator";

export class CreateUserDto {

  @IsString()
  @IsNotEmpty()
  readonly name!: string;

  @IsEmail()
  readonly email!: string;

  @IsNumber()
  readonly age!: number;

  @MinLength(6)
  @IsAlphanumeric()
  readonly password!: string 
} 