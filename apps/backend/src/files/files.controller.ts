import {
  Controller,
  Get,
  Post,
  Param,
  Res,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { Response } from 'express';
import { FilesService } from './files.service';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('Files')
@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('upload')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Upload an image' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: { file: { type: 'string', format: 'binary' } },
    },
  })
  @UseInterceptors(FileInterceptor('file', { storage: memoryStorage() }))
  async upload(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('File is required');
    const id = await this.filesService.upload(file);
    return { fileId: id, filename: file.originalname, size: file.size };
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get an image by ID' })
  async getFile(@Param('id') id: string, @Res() res: Response) {
    const { stream, contentType } = await this.filesService.download(id);
    res.set('Content-Type', contentType);
    stream.pipe(res);
  }
}
