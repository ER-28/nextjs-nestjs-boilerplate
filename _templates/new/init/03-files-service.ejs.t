---
skip_if: "<%= !hasFileStorage ? 'true' : 'false' %>"
to: apps/backend/src/files/files.service.ts
---
<% if (isGridFS) { -%>
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { GridFSBucket, ObjectId } from 'mongodb';
import { Readable } from 'stream';

@Injectable()
export class FilesService {
  private bucket: GridFSBucket;

  constructor(@InjectConnection() private connection: Connection) {
    const db = this.connection.getClient().db();
    this.bucket = new GridFSBucket(db, { bucketName: 'uploads' });
  }

  async upload(
    file: Express.Multer.File,
  ): Promise<{ id: string; filename: string; mimetype: string; size: number }> {
    return new Promise((resolve, reject) => {
      const readable = new Readable();
      readable.push(file.buffer);
      readable.push(null);

      const uploadStream = this.bucket.openUploadStream(file.originalname, {
        metadata: { mimetype: file.mimetype },
      });

      readable.pipe(uploadStream);

      uploadStream.on('finish', () => {
        resolve({
          id: uploadStream.id.toString(),
          filename: file.originalname,
          mimetype: file.mimetype,
          size: file.size,
        });
      });

      uploadStream.on('error', reject);
    });
  }

  async download(id: string) {
    const objectId = new ObjectId(id);
    const cursor = this.bucket.find({ _id: objectId });
    const files = await cursor.toArray();

    if (!files.length) {
      throw new NotFoundException('File not found');
    }

    const stream = this.bucket.openDownloadStream(objectId);
    return {
      stream,
      contentType: files[0].metadata?.mimetype || 'application/octet-stream',
      filename: files[0].filename,
    };
  }

  async delete(id: string): Promise<void> {
    const objectId = new ObjectId(id);
    await this.bucket.delete(objectId);
  }
}
<% } else if (isMinIO) { -%>
import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as Minio from 'minio';

@Injectable()
export class FilesService {
  private client: Minio.Client;
  private bucket: string;

  constructor(private config: ConfigService) {
    this.client = new Minio.Client({
      endPoint: this.config.get('MINIO_ENDPOINT', 'localhost'),
      port: Number(this.config.get('MINIO_PORT', '9000')),
      useSSL: this.config.get('MINIO_USE_SSL', 'false') === 'true',
      accessKey: this.config.get('MINIO_ACCESS_KEY', 'minioadmin'),
      secretKey: this.config.get('MINIO_SECRET_KEY', 'minioadmin'),
    });
    this.bucket = this.config.get('MINIO_BUCKET', 'uploads');
  }

  async onModuleInit() {
    const exists = await this.client.bucketExists(this.bucket);
    if (!exists) {
      await this.client.makeBucket(this.bucket);
    }
  }

  async upload(
    file: Express.Multer.File,
  ): Promise<{ id: string; filename: string; mimetype: string; size: number }> {
    const etag = await this.client.putObject(
      this.bucket,
      `${Date.now()}-${file.originalname}`,
      file.buffer,
      file.size,
      { 'Content-Type': file.mimetype },
    );

    return {
      id: etag,
      filename: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
    };
  }

  async download(id: string) {
    try {
      const stream = await this.client.getObject(this.bucket, id);
      const stat = await this.client.statObject(this.bucket, id);
      return {
        stream,
        contentType: stat.meta?.['content-type'] || 'application/octet-stream',
        filename: id,
      };
    } catch {
      throw new NotFoundException('File not found');
    }
  }

  async delete(id: string): Promise<void> {
    await this.client.removeObject(this.bucket, id);
  }
}
<% } else if (isRedisStorage) { -%>
import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, RedisClientType } from 'redis';

@Injectable()
export class FilesService {
  private client: RedisClientType;
  private ttl: number;

  constructor(private config: ConfigService) {
    this.ttl = Number(this.config.get('REDIS_FILE_TTL', '86400'));
  }

  async onModuleInit() {
    this.client = createClient({
      url: this.config.get('REDIS_URL', 'redis://localhost:6379'),
    });
    await this.client.connect();
  }

  async upload(
    file: Express.Multer.File,
  ): Promise<{ id: string; filename: string; mimetype: string; size: number }> {
    const id = `file:${Date.now()}:${Math.random().toString(36).slice(2)}`;

    await this.client.hSet(id, {
      buffer: file.buffer.toString('base64'),
      filename: file.originalname,
      mimetype: file.mimetype,
      size: String(file.size),
    });
    await this.client.expire(id, this.ttl);

    return {
      id,
      filename: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
    };
  }

  async download(id: string) {
    const data = await this.client.hGetAll(id);
    if (!data || !data.buffer) {
      throw new NotFoundException('File not found');
    }

    const stream = new (require('stream').Readable)();
    stream.push(Buffer.from(data.buffer, 'base64'));
    stream.push(null);

    return {
      stream,
      contentType: data.mimetype || 'application/octet-stream',
      filename: data.filename || id,
    };
  }

  async delete(id: string): Promise<void> {
    await this.client.del(id);
  }
}
<% } -%>
