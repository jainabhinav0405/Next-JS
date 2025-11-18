import {
  Table,
  Model,
  Column,
  DataType,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  PrimaryKey,
  Default,
} from 'sequelize-typescript';
import { User } from './user.model';
import { Course } from './course.model';

@Table({ tableName: 'Enrollments' })
export class Enrollment extends Model<Enrollment> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id: string;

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

  @Column({defaultValue:0})
  progress:number

  @Default(Date.now())
  @Column({ field: 'enrolledAt' })
  enrolledAt: Date;
}