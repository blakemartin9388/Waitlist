import { Resolver, Mutation, Query, Args } from '@nestjs/graphql';
import { WaitlistService } from './waitlist.service';
import { WaitlistStatusDto } from './dto/waitlist-status.dto';
import { UsePipes } from '@nestjs/common';
import { EmailValidationPipe } from './pipes/email-validation.pipe';

@Resolver()
export class WaitlistResolver {
  constructor(private readonly waitlistService: WaitlistService) {}

  @Mutation(() => WaitlistStatusDto, { name: 'addToWaitlist' })
  @UsePipes(EmailValidationPipe)
  async addToWaitlist(
    @Args('email', EmailValidationPipe) email: string,
  ): Promise<WaitlistStatusDto> {
    const result = await this.waitlistService.addToWaitlist(email);
    
    return {
      email: result.email,
      isRegistered: true,
      registeredAt: result.registeredAt.toISOString(),
    };
  }

  @Query(() => WaitlistStatusDto, { name: 'getWaitlistStatus' })
  @UsePipes(EmailValidationPipe)
  async getWaitlistStatus(
    @Args('email', EmailValidationPipe) email: string,
  ): Promise<WaitlistStatusDto> {
    const result = await this.waitlistService.getWaitlistStatus(email);
    
    return {
      email: result.email,
      isRegistered: result.isRegistered,
      registeredAt: result.registeredAt?.toISOString(),
    };
  }
}
