import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class AgePipe implements PipeTransform {
  transform(value: number, metadata: ArgumentMetadata) {
    if(Number.isNaN(value)) {
      throw new BadRequestException('Age must be a number');
    }
    if (value < 0) {
      throw new BadRequestException('Age cannot be negative');
    }else if (value < 18) {
      throw new BadRequestException('You are not an adult.');
    }
    return value;
  }
}
