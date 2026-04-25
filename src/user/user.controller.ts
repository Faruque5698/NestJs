import { Controller, Get } from '@nestjs/common';

@Controller('user')
export class UserController {
  @Get()
  getUser(): string {
    return 'User data fetch successfully! This is a sample response from the UserController.';
  }
}
