import * as Sentry from '@sentry/nestjs';

const sentryDsn = process.env.SENTRY_DSN;

if (sentryDsn && sentryDsn.trim() !== '') {
  Sentry.init({
    dsn: sentryDsn,
    tracesSampleRate: 1.0,
    profileSessionSampleRate: 1.0,
    profileLifecycle: 'trace',
    sendDefaultPii: true,
    _experiments: { enableLogs: true },
  });
}
