import { Injectable, type OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { cert, initializeApp, type ServiceAccount } from 'firebase-admin/app';
import { type DecodedIdToken, getAuth } from 'firebase-admin/auth';

@Injectable()
export class FirebaseService implements OnModuleInit {
  constructor(private readonly configService: ConfigService) {}

  onModuleInit(): void {
    const serviceAccountAsBase64: string = this.configService.getOrThrow(
      'FIREBASE_SERVICE_ACCOUNT',
    );
    const serviceAccount: ServiceAccount = JSON.parse(
      Buffer.from(serviceAccountAsBase64, 'base64').toString(),
    );

    initializeApp({
      credential: cert(serviceAccount),
    });
  }

  async verifyIdToken(token: string): Promise<DecodedIdToken | null> {
    try {
      return await getAuth().verifyIdToken(token);
    } catch {
      return null;
    }
  }
}
