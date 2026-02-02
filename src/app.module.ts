import { Module } from '@nestjs/common';
import { EmailService } from './modules/email.service';

@Module({
  providers: [EmailService],
  controllers: [EmailService],
})
export class AppModule {}
