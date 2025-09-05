export class Attributes {
  private params = { func: 'anonymous', extras: {} };

  constructor(func: string) {
    this.params.func = func;
  }

  with(key: string, value: any): Attributes {
    this.params.extras[key] = value;
    return this;
  }

  toJson() {
    return this.params;
  }

  toErrorJson(error: any) {
    if (error instanceof Error) {
      this.params.extras['error'] = {
        name: error.name,
        message: error.message,
        stack: error.stack,
      };
    } else {
      this.params.extras['error'] = error;
    }

    return this.params;
  }
}
