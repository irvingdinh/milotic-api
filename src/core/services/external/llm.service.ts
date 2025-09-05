import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class LlmService {
  private readonly _openAI: OpenAI;

  constructor(private readonly configService: ConfigService) {
    this._openAI = new OpenAI({
      apiKey: this.configService.getOrThrow('OPENAI_API_KEY'),
    });
  }

  openAI(): OpenAI {
    return this._openAI;
  }
}
