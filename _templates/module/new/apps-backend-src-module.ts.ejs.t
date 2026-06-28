---
to: apps/backend/src/<%= namePlural %>/<%= namePlural %>.module.ts
---
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { <%= hName %>Controller } from './<%= namePlural %>.controller';
import { <%= hName %>Service } from './<%= namePlural %>.service';
import { <%= hName %>, <%= hName %>Schema } from './schemas/<%= name %>.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: <%= hName %>.name, schema: <%= hName %>Schema }]),
  ],
  controllers: [<%= hName %>Controller],
  providers: [<%= hName %>Service],
  exports: [<%= hName %>Service],
})
export class <%= hName %>Module {}
