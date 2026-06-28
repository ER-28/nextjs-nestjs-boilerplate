---
to: "<%= hasFileStorage ? 'apps/backend/src/files/files.module.ts' : '' %>"
---
import { Module, Global } from '@nestjs/common';
<% if (isGridFS) { -%>
import { MongooseModule } from '@nestjs/mongoose';
<% } -%>
import { FilesController } from './files.controller';
import { FilesService } from './files.service';

@Global()
@Module({
<% if (isGridFS) { -%>
  imports: [MongooseModule],
<% } else { -%>
  imports: [],
<% } -%>
  controllers: [FilesController],
  providers: [FilesService],
  exports: [FilesService],
})
export class FilesModule {}
