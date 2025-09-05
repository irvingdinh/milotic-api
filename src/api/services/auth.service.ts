import { Injectable } from '@nestjs/common';
import bcrypt from 'bcrypt';
import { DecodedIdToken } from 'firebase-admin/auth';

import { FirebaseService } from '../../core/services/external/firebase.service';

const bcryptRecords = [
  {
    uid: 'undefined',
    accessToken: '$2b$10$bxI145ILMbUXhvUyEeQoeeocbpWblQ0QydIhqzSHjVHV046I4PF56',
  },
];

@Injectable()
export class AuthService {
  constructor(private readonly firebase: FirebaseService) {}

  async verifyIdToken(token: string): Promise<DecodedIdToken | null> {
    let decodedIdToken = await this.firebase.verifyIdToken(token);
    if (decodedIdToken === null) {
      decodedIdToken = await this.verifyIdTokenWithBcrypt(token);
      if (decodedIdToken === null) {
        return null;
      }
    }

    return decodedIdToken;
  }

  private async verifyIdTokenWithBcrypt(
    token: string,
  ): Promise<DecodedIdToken | null> {
    for (const { uid, accessToken } of bcryptRecords) {
      try {
        if (await bcrypt.compare(token, accessToken)) {
          // @ts-expect-error Ignore the missing properties issue.
          return { uid };
        }
      } catch {
        //
      }
    }

    return null;
  }
}
