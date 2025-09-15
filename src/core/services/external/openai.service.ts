import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { Stream } from 'openai/streaming';

export const DEFAULT_MODEL = 'gpt-5-nano';

@Injectable()
export class OpenAIService {
  private readonly client: OpenAI;

  constructor(private readonly configService: ConfigService) {
    this.client = new OpenAI({
      apiKey: this.configService.getOrThrow('OPENAI_API_KEY'),
    });
  }

  createTextResponse(params: {
    input: string;
    model?: string;
    instructions?: string;
    stream?: false;
  }): Promise<OpenAI.Responses.Response>;
  createTextResponse(params: {
    input: string;
    model?: string;
    instructions?: string;
    stream: true;
  }): Promise<Stream<OpenAI.Responses.ResponseStreamEvent>>;
  createTextResponse({
    input,
    model = DEFAULT_MODEL,
    instructions = "You're a helpful AI assistant.",
    stream = false,
  }: {
    input: string;
    model?: string;
    instructions?: string;
    stream?: boolean;
  }): Promise<
    OpenAI.Responses.Response | Stream<OpenAI.Responses.ResponseStreamEvent>
  > {
    return this.client.responses.create({
      model,
      instructions,
      input,
      stream,
    }) as Promise<
      OpenAI.Responses.Response | Stream<OpenAI.Responses.ResponseStreamEvent>
    >;
  }
}
