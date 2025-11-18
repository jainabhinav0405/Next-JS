import { UUIDV4 } from 'sequelize';
import { Column, DataType, Model } from 'sequelize-typescript';
import { CustomTable } from 'src/utils/custom-class-validator/validator/customTable';
import { ARTICLE_STATUS } from '../constants/article.constant';

@CustomTable('article', {
    indexes: [
        {
            unique: true,
            fields: ['id'],
        },
        {
            fields: ['title'],
        },
    ],
})
export class Article extends Model<Article> {
    @Column({
        type: DataType.UUID,
        primaryKey: true,
        defaultValue: UUIDV4,
    })
    public id: string;

    @Column({
        type: DataType.ENUM(...Object.values(ARTICLE_STATUS)),
        allowNull: false,
        defaultValue: ARTICLE_STATUS.ARCHIVED,
    })
    public status: ARTICLE_STATUS;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
    })
    public isPublic: boolean;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    public title: string;

    @Column({
        type: DataType.TEXT, // text having maximum content
        allowNull: false,
    })
    public content: string;

    @Column({
        type: DataType.DATE,
        allowNull: false,
    })
    public publishDate: Date;

    @Column({
        type: DataType.DECIMAL,
        allowNull: false,
    })
    public price: number;

    @Column({
        type: DataType.STRING,
        allowNull:false,
    })
    public userId:string;
}
