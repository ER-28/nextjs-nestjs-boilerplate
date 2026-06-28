---
to: apps/backend/src/<%= namePlural %>/<%= namePlural %>.service.ts
---
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { <%= hName %>, <%= hName %>Document } from './schemas/<%= name %>.schema';
import { Create<%= hName %>Dto } from './dto/create-<%= name %>.dto';
import { Update<%= hName %>Dto } from './dto/update-<%= name %>.dto';

@Injectable()
export class <%= hName %>Service {
  constructor(
    @InjectModel(<%= hName %>.name) private model: Model&lt;<%= hName %>Document&gt;,
  ) {}

  async create(dto: Create<%= hName %>Dto): Promise&lt;<%= hName %>&gt; {
    return this.model.create(dto);
  }

  async findAll(): Promise&lt;<%= hName %>[]&gt; {
    return this.model.find().sort({ createdAt: -1 }).exec();
  }

  async findById(id: string): Promise&lt;<%= hName %>&gt; {
    const doc = await this.model.findById(id).exec();
    if (!doc) throw new NotFoundException('<%= hName %> not found');
    return doc;
  }

  async update(id: string, dto: Update<%= hName %>Dto): Promise&lt;<%= hName %>&gt; {
    const doc = await this.model.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!doc) throw new NotFoundException('<%= hName %> not found');
    return doc;
  }

  async remove(id: string): Promise&lt;void&gt; {
    const doc = await this.model.findByIdAndDelete(id).exec();
    if (!doc) throw new NotFoundException('<%= hName %> not found');
  }
}
