import {
  Table,
  Model,
  Column,
  DataType,
  PrimaryKey,
  Default,
} from 'sequelize-typescript';
import { UserRole } from 'src/common/constants/user.constants';


@Table({ tableName: 'Users',timestamps:false })
export class User extends Model{
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id: string;

  @Column({ allowNull: false })
  name: string;

  @Column({ allowNull: false, unique: true })
  email: string;

  @Column({ allowNull: false })
  password: string;

  @Column(DataType.ENUM(...Object.values(UserRole)))
  role:string;
}