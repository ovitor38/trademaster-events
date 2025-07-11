import { Injectable } from '@nestjs/common';
import { MailerService } from '../../src/services/mailer/mailer.service';

@Injectable()
export class MailerServiceTest extends MailerService {
  private sentEmails: { to: string; subject: string; html: string }[] = [];

  protected sendHtml(to: string, subject: string, html: string): Promise<any> {
    this.sentEmails.push({ to, subject, html });
    console.log(`Simulated email sent to ${to} with subject: ${subject}`);
    return Promise.resolve();
  }

  getSentEmails() {
    return this.sentEmails;
  }

  clearSentEmails() {
    this.sentEmails = [];
  }
}
