import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { isEmail } from 'class-validator';

@Injectable()
export class EmailValidationPipe implements PipeTransform {
  transform(value: any) {
    if (!value || typeof value !== 'string') {
      throw new BadRequestException('Email must be a non-empty string');
    }

    const trimmedEmail = value.trim();
    
    if (!trimmedEmail) {
      throw new BadRequestException('Email cannot be empty');
    }

    if (!isEmail(trimmedEmail)) {
      throw new BadRequestException('Email must be a valid email address');
    }

    return trimmedEmail;
  }
}
