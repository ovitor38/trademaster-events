export interface ExceptionDetails {
  status: number;
  error: string;
  messageTemplate: (args?: any) => string;
}
