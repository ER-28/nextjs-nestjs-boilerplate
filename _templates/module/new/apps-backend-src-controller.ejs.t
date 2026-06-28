---
to: apps/backend/src/<%= namePlural %>/<%= namePlural %>.controller.ts
---
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { <%= hName %>Service } from './<%= namePlural %>.service';
import { Create<%= hName %>Dto } from './dto/create-<%= name %>.dto';
import { Update<%= hName %>Dto } from './dto/update-<%= name %>.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('<%= hNamePlural %>')
@ApiBearerAuth()
@Controller({ path: '<%= namePlural %>', version: '1' })
export class <%= hName %>Controller {
  constructor(private readonly service: <%= hName %>Service) {}

  @Post()
  @Roles(Role.Admin, Role.SuperAdmin)
  @ApiOperation({ summary: 'Create a <%= name %>' })
  create(@Body() dto: Create<%= hName %>Dto) {
    return this.service.create(dto);
  }

  @Get()
  @Public()
  @ApiOperation({ summary: 'List all <%= namePlural %>' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get a <%= name %> by ID' })
  findById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Patch(':id')
  @Roles(Role.Admin, Role.SuperAdmin)
  @ApiOperation({ summary: 'Update a <%= name %>' })
  update(@Param('id') id: string, @Body() dto: Update<%= hName %>Dto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Roles(Role.Admin, Role.SuperAdmin)
  @ApiOperation({ summary: 'Delete a <%= name %>' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
