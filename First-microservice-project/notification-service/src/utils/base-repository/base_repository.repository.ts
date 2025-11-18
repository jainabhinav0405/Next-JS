import { Injectable } from '@nestjs/common';
import {
    Attributes,
    CreateOptions,
    DestroyOptions,
    FindOptions,
    Model,
    ModelStatic,
    UpdateOptions,
    WhereOptions,
} from 'sequelize';
import { MakeNullishOptional } from 'sequelize/types/utils';
import { DEFAULT_PAGE, DEFAULT_PER_PAGE } from 'src/constants/database';
import { IModelOption } from './base_repository.interface';

@Injectable()
export class BaseRepository<T extends Model = Model> {
    constructor(public readonly model: ModelStatic<T>) {}

    // Check if entity exists
    async exists(options: FindOptions<T['_attributes']>) {
        const count = await this.model.count(options);
        return count > 0;
    }

    // Get one by custom conditions
    async findOne(
        where: WhereOptions<Attributes<T>> = {},
        options?: IModelOption<T>,
    ) {
        return await this.model.findOne({
            where,
            group: options.group,
            order: options.order,
            raw: options?.raw ?? false,
            attributes: options.attributes as any,
        });
    }

    // Get all and Customize attributes as well
    async findAll(
        where: WhereOptions<Attributes<T>> = {},
        options?: IModelOption<T>,
    ) {
        return await this.model.findAll({
            where,
            group: options.group,
            order: options.order,
            raw: options?.raw ?? true,
            attributes: options.attributes as any,
            ...this.getPaginationParams(options.page, options.perPage),
        });
    }

    // Get all and Customize attributes as well
    async findAndCountAll(
        where: WhereOptions<Attributes<T>> = {},
        options?: IModelOption<T>,
    ) {
        return await this.model.findAndCountAll({
            where,
            order: options.order,
            raw: options?.raw ?? true,
            attributes: options.attributes as any,
            ...(options.group && { group: options.group }),
            ...this.getPaginationParams(options.page, options.perPage),
        });
    }

    // Create entity
    async create(
        data: MakeNullishOptional<T['_creationAttributes']>,
        options?: CreateOptions<T['_attributes']>,
    ) {
        return await this.model.create(data, options);
    }

    // Update entities by custom conditions
    async update(
        data: Partial<T['_attributes']>,
        options: UpdateOptions<T['_attributes']>,
    ) {
        return await this.model.update(data, options);
    }

    // Delete entities by custom conditions
    async delete(options: DestroyOptions<T['_attributes']>) {
        return await this.model.destroy(options);
    }

    // Pagination parameter function, this will get page and perPage and return limit and offset
    getPaginationParams(
        page = DEFAULT_PAGE,
        perPage = DEFAULT_PER_PAGE,
        isPagination = true,
    ) {
        const limit = perPage;
        const offset = (page - 1) * perPage;
        return isPagination ? { limit, offset } : {};
    }
}
