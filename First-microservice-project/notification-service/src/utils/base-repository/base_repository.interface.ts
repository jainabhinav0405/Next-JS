import { GroupOption, Model, Order } from 'sequelize';

export type IModelOption<T extends Model = Model> = {
    page?: number;
    perPage?: number;
    attributes?: (keyof T)[];
    group?: GroupOption;
    order?: Order;
    raw?: boolean;
};
