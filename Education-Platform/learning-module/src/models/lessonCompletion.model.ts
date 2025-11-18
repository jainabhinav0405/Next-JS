import {
  Table,
  Model,
  Column,
  DataType,
  PrimaryKey,
  Default,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { User } from './user.model';
import { Lesson } from './lesson.model';
import { Course } from './course.model';

@Table({ tableName: 'Lesson_Completions' })
export class LessonCompletion extends Model<LessonCompletion> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID, allowNull: false })
  userId: string;

  @BelongsTo(() => User)
  user: User;

  @ForeignKey(() => Lesson)
  @Column({ type: DataType.UUID, allowNull: false })
  lessonId: string;

  @BelongsTo(() => Lesson)
  lesson: Lesson;

  @ForeignKey(() => Course)
  @Column({ type: DataType.UUID, allowNull: false })
  courseId: string;

  @BelongsTo(() => Course)
  course: Course;

  @Column({
    defaultValue: 'incomplete',
  })
  status: 'incomplete' | 'complete';
}