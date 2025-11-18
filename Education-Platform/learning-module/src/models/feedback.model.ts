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
import { Course } from './course.model';

@Table({ tableName: 'Feedbacks' })
export class Feedback extends Model{
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id: string;

  @Column({ type: DataType.TEXT})
  comment: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  rating: number;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID, allowNull: false })
  userId: string;

  @BelongsTo(() => User)
  user: User;

  @ForeignKey(() => Course)
  @Column({ type: DataType.UUID, allowNull: false })
  courseId: string;

  @BelongsTo(() => Course)
  course: Course;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;
}