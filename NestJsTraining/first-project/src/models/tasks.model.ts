import {Table,Column,Model, PrimaryKey, AutoIncrement, Default} from "sequelize-typescript"

@Table({
    timestamps:false,
    tableName:'Tasks'
})
export class Tasks extends Model{
    @PrimaryKey
    @AutoIncrement
    @Column
    taskId:number
    @Column
    title:string
    @Column
    subject:string
    @Column
    dueDays:number
    @Default("TODO")
    @Column
    status:"TODO" | "COMPLETED" | "ONGOING"
}
