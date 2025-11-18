
export interface Task{
    taskId:number
    title:string
    subject:string
    dueDays:number
    status:"TODO" | "COMPLETED" | "ONGOING"
}