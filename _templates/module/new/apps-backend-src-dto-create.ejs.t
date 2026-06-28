---
to: apps/backend/src/<%= namePlural %>/dto/create-<%= name %>.dto.ts
---
import { IsString, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class Create<%= hName %>Dto {
  @ApiProperty({ example: 'My <%= hName %>' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'A description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
