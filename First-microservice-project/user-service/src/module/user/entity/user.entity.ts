import {
    Column,
    DataType,
    Model,
    Table,
    TableOptions,
} from 'sequelize-typescript';
import { User } from '../interface/user.interface';
const tableOptions: TableOptions = {
    tableName: 'userEntity',
    // underscored: true,
    // timestamps: true,
    // createdAt: 'created_at',
    // updatedAt: 'updated_at',
};

/**
 * @interface User
 * @description we implement User interface in class UserEntity it means when we not implements the User properties then typeScript will throw error
 * so in our case implements the properties of implements interface is mandatory
 */

@Table(tableOptions)
export class UserEntity extends Model<UserEntity> implements User {
    @Column({
        type: DataType.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataType.UUIDV4,
    })
    public id: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    public name: string;

    @Column({
        type: DataType.ENUM,
        values: ['Admin', 'SuperAdmin', 'User'],
    })
    public role: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    public email: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    public password: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    street: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    postalCode: number;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    city: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    district: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    state: string;

    @Column({
        type: DataType.DATE,
        allowNull: true,
    })
    createdAt: any;

    @Column({
        type: DataType.DATE,
        allowNull: true,
    })
    updatedAt: any;
}
