import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { Module, Controller, Get, Post, Body, Param, Res } from '@nestjs/common';
import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { nanoid } from 'nanoid';

const prisma = new PrismaClient();

@Controller()
class AppController {

  // Health check
  @Get('health')
  health() {
    return { ok: true };
  }

  // Shorten URL
  @Post('shorten')
  async shorten(@Body() body: { url: string }) {
    try {
      if (!body.url) {
        return { error: 'URL is required' };
      }

      // Check if already exists (optimization)
      const existing = await prisma.link.findFirst({
        where: { originalUrl: body.url },
      });

      if (existing) {
        return {
          shortUrl: `http://localhost:3000/${existing.shortCode}`,
        };
      }

      // Generate short code
      const code = nanoid(6);

      // Save to DB
      await prisma.link.create({
        data: {
          shortCode: code,
          originalUrl: body.url,
        },
      });

      return {
        shortUrl: `http://localhost:3000/${code}`,
      };

    } catch (err) {
      console.error(err);
      return { error: 'Internal server error' };
    }
  }

  // Redirect
  @Get(':code')
  async redirect(@Param('code') code: string, @Res() res: Response) {
    try {
      const link = await prisma.link.findUnique({
        where: { shortCode: code },
      });

      if (!link) {
        return res.status(404).send('Not found');
      }

      return res.redirect(link.originalUrl);

    } catch (err) {
      console.error(err);
      return res.status(500).send('Server error');
    }
  }
}

@Module({
  controllers: [AppController],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // allow frontend
  await app.listen(3000);
}

bootstrap();