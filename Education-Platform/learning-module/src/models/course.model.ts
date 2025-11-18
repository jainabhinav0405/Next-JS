import {
  Table,
  Model,
  Column,
  DataType,
  PrimaryKey,
  Default,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';
import { User } from './user.model';
import { Categories } from 'src/common/constants/course.constants';

@Table({ tableName: 'Courses' })
export class Course extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id: string;

  @Column({ allowNull: false })
  title: string;

  @Column(DataType.ENUM(...Object.values(Categories)))
  category:string;

  @Column({ allowNull: true })
  description: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID })
  instructorId: string;

  @BelongsTo(() => User)
  instructor: User;

  @Column({ defaultValue: 0 })
  totalLessons: number;
}