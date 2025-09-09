import { Test, TestingModule } from '@nestjs/testing';

import { StoreController } from '../../../../../src/api/controllers/applications/rewrite/store.controller';
import { ApiService } from '../../../../../src/api/services/api.service';
import { LlmService } from '../../../../../src/core/services/external/llm.service';

describe(StoreController.name, () => {
  let controller: StoreController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StoreController],
      providers: [
        {
          provide: ApiService,
          useValue: {
            ensureAuthorize: jest.fn(),
            setThrottle: jest.fn(),
            deleteThrottle: jest.fn(),
          },
        },
        {
          provide: LlmService,
          useValue: {
            openAI: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<StoreController>(StoreController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should rewrite text with full payload (happy path)', async () => {
    const mockReq = {
      body: {
        text: 'This is an text that need to be rewritten for better grammer and clarity.',
      },
      headers: {
        authorization: 'Bearer mock-token',
      },
    };

    const mockRes = {
      setHeader: jest.fn(),
      write: jest.fn(),
      end: jest.fn(),
      writableEnded: false,
    };

    const mockDecodedToken = { uid: 'test-user-123' };
    const mockApiService = controller['apiService'];
    const mockLlmService = controller['llmService'];

    (mockApiService.ensureAuthorize as jest.Mock).mockResolvedValue(mockDecodedToken);
    (mockApiService.setThrottle as jest.Mock).mockResolvedValue(undefined);
    (mockApiService.deleteThrottle as jest.Mock).mockResolvedValue(undefined);

    const mockStream = {
      [Symbol.asyncIterator]: function* () {
        yield { type: 'response.output_text.delta', delta: 'This is a text that needs to be rewritten for better grammar and clarity.' };
        yield { type: 'response.completed' };
      },
    };

    (mockLlmService.openAI as jest.Mock).mockReturnValue({
      responses: {
        create: jest.fn().mockResolvedValue(mockStream),
      },
    });

    await controller.invoke(mockReq as any, mockRes as any);

    expect(mockApiService.ensureAuthorize).toHaveBeenCalledWith(mockReq, true);
    expect(mockApiService.setThrottle).toHaveBeenCalledWith('test-user-123');
    expect(mockLlmService.openAI).toHaveBeenCalled();
    expect(mockRes.setHeader).toHaveBeenCalledWith('Content-Type', 'text/plain; charset=utf-8');
    expect(mockRes.write).toHaveBeenCalledWith('This is a text that needs to be rewritten for better grammar and clarity.');
    expect(mockRes.end).toHaveBeenCalled();
    expect(mockApiService.deleteThrottle).toHaveBeenCalledWith('test-user-123');
  });
});
