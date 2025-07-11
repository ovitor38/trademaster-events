import * as Sentry from '@sentry/nestjs';
import { DotenvConfig } from './utils/dotenv.config';

const sentryDsn = DotenvConfig.getOrThrow('SENTRY_DSN');

Sentry.init({
  dsn: sentryDsn,
  tracesSampleRate: 1.0,
  profileSessionSampleRate: 1.0,
  profileLifecycle: 'trace',
  sendDefaultPii: true,
  _experiments: { enableLogs: true },
});
