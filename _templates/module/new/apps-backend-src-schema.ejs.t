---
to: apps/backend/src/<%= namePlural %>/schemas/<%= name %>.schema.ts
---
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type <%= hName %>Document = HydratedDocument&lt;<%= hName %>&gt;;

@Schema({ timestamps: true })
export class <%= hName %> {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ trim: true })
  description?: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const <%= hName %>Schema = SchemaFactory.createForClass(<%= hName %>);
