import { NotFoundException, Logger } from '@nestjs/common';
import { Model, Document } from 'mongoose';

export abstract class BaseRepository<T extends Document> {
  protected abstract readonly logger: Logger;

  constructor(protected readonly model: Model<T>) {}

  async create(data: Partial<unknown>): Promise<T> {
    return this.model.create(data);
  }

  async findAll(
    filter: Record<string, unknown> = {},
    options: {
      sort?: Record<string, 1 | -1>;
      skip?: number;
      limit?: number;
      populate?: string | string[];
    } = {},
  ): Promise<{ data: T[]; total: number }> {
    const { sort = {}, skip = 0, limit = 20, populate } = options;

    let query = this.model.find(filter).sort(sort).skip(skip).limit(limit);
    if (populate) query = query.populate(populate) as typeof query;

    const [data, total] = await Promise.all([
      query.exec(),
      this.model.countDocuments(filter),
    ]);

    return { data, total };
  }

  async findById(id: string, populate?: string | string[]): Promise<T | null> {
    let query = this.model.findById(id);
    if (populate) query = query.populate(populate) as typeof query;
    return query.exec();
  }

  async findByIdOrFail(
    id: string,
    populate?: string | string[],
    entityName = 'Entity',
  ): Promise<T> {
    const doc = await this.findById(id, populate);
    if (!doc) throw new NotFoundException(`${entityName} not found`);
    return doc;
  }

  async update(
    id: string,
    data: Partial<unknown>,
    populate?: string | string[],
  ): Promise<T | null> {
    let query = this.model.findByIdAndUpdate(id, data, { new: true });
    if (populate) query = query.populate(populate) as typeof query;
    return query.exec();
  }

  async updateOrFail(
    id: string,
    data: Partial<unknown>,
    populate?: string | string[],
    entityName = 'Entity',
  ): Promise<T> {
    const doc = await this.update(id, data, populate);
    if (!doc) throw new NotFoundException(`${entityName} not found`);
    return doc;
  }

  async remove(id: string): Promise<T | null> {
    return this.model.findByIdAndDelete(id).exec();
  }

  async removeOrFail(id: string, entityName = 'Entity'): Promise<T> {
    const doc = await this.remove(id);
    if (!doc) throw new NotFoundException(`${entityName} not found`);
    return doc;
  }

  async count(filter: Record<string, unknown> = {}): Promise<number> {
    return this.model.countDocuments(filter).exec();
  }
}
