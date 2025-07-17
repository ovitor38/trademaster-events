import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Transporter, createTransport } from 'nodemailer';
import { renderFile } from 'ejs';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class MailerService {
  transporter: Transporter;
  webAppUrl: string;
  serverUrl: string;

  constructor(private readonly configService: ConfigService) {
    this.transporter = createTransport({
      host: this.configService.getOrThrow('MAIL_HOST'),
      port: this.configService.getOrThrow('MAIL_PORT'),
      auth: {
        user: this.configService.getOrThrow('MAIL_USER'),
        pass: this.configService.getOrThrow('MAIL_PASS'),
      },
    });
    this.webAppUrl = this.configService.getOrThrow('WEB_APP_URL');
    this.serverUrl = this.configService.getOrThrow('SERVER_URL');
  }

  private getTemplateFile(template: string) {
    const templatePath = path.join(
      process.cwd(),
      'static',
      'templates',
      `${template}/index.ejs`,
    );

    return templatePath;
  }

  private getAssetUrl(file: string) {
    return `${this.serverUrl}/assets/${file}`;
  }

  private getSvgAsBase64(fileName: string): string {
    const filePath = path.join(process.cwd(), 'static', 'assets', fileName);
    return `data:image/svg+xml;base64,${fs.readFileSync(filePath, 'base64')}`;
  }

  protected sendHtml(to: string, subject: string, html: string) {
    return this.transporter.sendMail({
      from: this.configService.getOrThrow('MAIL_USER'),
      to,
      subject,
      html,
    });
  }

  async sendForgotPasswordEmail(email: string, token: string) {
    const resetPasswordUrl = `${this.webAppUrl}/reset-password/${token}/reset`;
    const assetUrlLogo = this.getSvgAsBase64('logo-reserve-center.svg');
    const assetUrlResetPwd = this.getSvgAsBase64('reset-password.svg');

    const template = this.getTemplateFile('forgot-password');
    const html = await renderFile(template, {
      resetPasswordUrl,
      assetUrlLogo,
      assetUrlResetPwd,
    });

    // dev only
    const outputFilePath = path.join(
      process.cwd(),
      '/.temp/output',
      'forgot-password-email.html',
    );
    if (!fs.existsSync(path.dirname(outputFilePath))) {
      fs.mkdirSync(path.dirname(outputFilePath), { recursive: true });
    }
    fs.writeFileSync(outputFilePath, html, 'utf8');

    return this.sendHtml(email, 'Orit Inventário - Redefinição de senha', html);
  }
}
