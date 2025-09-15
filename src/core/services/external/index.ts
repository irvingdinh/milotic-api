import { FirebaseService } from './firebase.service';
import { OpenAIService } from './openai.service';
import { PrismaService } from './prisma.service';

export const externalServices = [FirebaseService, OpenAIService, PrismaService];
