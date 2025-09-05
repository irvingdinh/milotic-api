import { FirebaseService } from './firebase.service';
import { LlmService } from './llm.service';
import { PrismaService } from './prisma.service';

export const externalServices = [FirebaseService, LlmService, PrismaService];
