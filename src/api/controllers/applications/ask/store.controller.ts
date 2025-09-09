import {
  Controller,
  InternalServerErrorException,
  Post,
  Req,
  Res,
  UnprocessableEntityException,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import Joi from 'joi';

import { LlmService } from '../../../../core/services/external/llm.service';
import { serializeError } from '../../../../core/utils/errors';
import { ApiService } from '../../../services/api.service';

@Controller('/api/v1/applications/ask')
export class StoreController {
  constructor(
    private readonly apiService: ApiService,
    private readonly llmService: LlmService,
  ) {}

  @Post()
  async invoke(@Req() req: Request, @Res() res: Response) {
    const schema = Joi.object<RequestPayload>({
      text: Joi.string().max(254).required(),
    });

    const { value, error } = schema.validate(req.body);
    if (error) {
      throw new UnprocessableEntityException(error.message);
    }

    const decodedIdToken = await this.apiService.ensureAuthorize(req, true);

    try {
      await this.apiService.setThrottle(decodedIdToken.uid);

      const openai = this.llmService.openAI();
      const stream = await openai.responses.create({
        model: 'gpt-5-nano',
        instructions: `Respond with the absolute minimum number of words. Curtness is acceptable.`,
        input: value.text,
        stream: true,
      });

      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Transfer-Encoding', 'chunked');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      for await (const event of stream) {
        switch (event.type) {
          case 'response.output_text.delta':
            res.write(event.delta);
            break;
          case 'response.completed':
            res.end();
            break;
        }
      }
    } catch (error) {
      console.log(serializeError(error as Error));
      throw new InternalServerErrorException();
    } finally {
      if (!res.writableEnded) {
        res.end();
      }

      void this.apiService.deleteThrottle(decodedIdToken.uid);
    }
  }
}

declare type RequestPayload = {
  text: string;
};
