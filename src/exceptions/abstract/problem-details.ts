export class ProblemDetails {
  public readonly status: number;
  public readonly title: string;
  public readonly detail: string;
  public readonly instance: string;
  public readonly type: string;
  public extensions?: Record<string, any>;

  constructor(
    status: number,
    title: string,
    detail: string,
    instance: string,
    type: string = 'about:blank',
    extensions: Record<string, any> = {},
  ) {
    this.type = type;
    this.title = title;
    this.status = status;
    this.detail = detail;
    this.instance = instance;
    this.extensions = extensions;
  }
}
