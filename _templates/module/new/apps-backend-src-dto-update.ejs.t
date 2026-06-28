---
to: apps/backend/src/<%= namePlural %>/dto/update-<%= name %>.dto.ts
---
import { PartialType } from '@nestjs/swagger';
import { Create<%= hName %>Dto } from './create-<%= name %>.dto';

export class Update<%= hName %>Dto extends PartialType(Create<%= hName %>Dto) {}
