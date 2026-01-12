import { Injectable, ConflictException } from '@nestjs/common';

interface WaitlistEntry {
  email: string;
  registeredAt: Date;
}

@Injectable()
export class WaitlistService {
  private waitlist: WaitlistEntry[] = [];

  async addToWaitlist(email: string): Promise<{ email: string; registeredAt: Date }> {
    const normalizedEmail = email.toLowerCase().trim();
    
    // Check if email already exists
    const existingEntry = this.waitlist.find(
      (entry) => entry.email.toLowerCase() === normalizedEmail,
    );

    if (existingEntry) {
      throw new ConflictException(`Email ${email} is already registered in the waitlist`);
    }

    // Add to waitlist
    const newEntry: WaitlistEntry = {
      email: normalizedEmail,
      registeredAt: new Date(),
    };

    this.waitlist.push(newEntry);

    return {
      email: newEntry.email,
      registeredAt: newEntry.registeredAt,
    };
  }

  async getWaitlistStatus(email: string): Promise<{
    email: string;
    isRegistered: boolean;
    registeredAt?: Date;
  }> {
    const normalizedEmail = email.toLowerCase().trim();
    
    const entry = this.waitlist.find(
      (entry) => entry.email.toLowerCase() === normalizedEmail,
    );

    return {
      email: normalizedEmail,
      isRegistered: !!entry,
      registeredAt: entry?.registeredAt,
    };
  }

  // Helper method for testing/debugging
  getAllEntries(): WaitlistEntry[] {
    return [...this.waitlist];
  }
}
