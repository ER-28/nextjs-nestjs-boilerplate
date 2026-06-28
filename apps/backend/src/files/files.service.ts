import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { GridFSBucket, ObjectId, Db } from 'mongodb';

@Injectable()
export class FilesService {
  private readonly logger = new Logger(FilesService.name);
  private bucket!: GridFSBucket;

  constructor(@InjectConnection() private connection: Connection) {
    const db = this.connection.db as unknown as Db;
    this.bucket = new GridFSBucket(db, { bucketName: 'uploads' });
  }

  async upload(file: Express.Multer.File): Promise<string> {
    return new Promise((resolve, reject) => {
      const uploadStream = this.bucket.openUploadStream(file.originalname, {
        metadata: { mimetype: file.mimetype },
      });

      uploadStream.on('finish', () => {
        resolve(uploadStream.id.toString());
      });

      uploadStream.on('error', (err) => {
        this.logger.error('GridFS upload error', err);
        reject(err);
      });

      uploadStream.end(file.buffer);
    });
  }

  async download(id: string): Promise<{
    stream: NodeJS.ReadableStream;
    contentType: string;
    filename: string;
  }> {
    const _id = new ObjectId(id);
    const files = await this.bucket.find({ _id }).toArray();

    if (!files.length) {
      throw new NotFoundException('File not found');
    }

    const file = files[0];
    const stream = this.bucket.openDownloadStream(_id);

    return {
      stream,
      contentType:
        (file.metadata as { mimetype?: string })?.mimetype ||
        'application/octet-stream',
      filename: file.filename,
    };
  }

  async delete(id: string): Promise<void> {
    const _id = new ObjectId(id);
    await this.bucket.delete(_id);
  }
}
