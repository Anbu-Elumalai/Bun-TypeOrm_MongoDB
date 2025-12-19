import { Entity, Column, ObjectIdColumn, ObjectId } from "typeorm";

@Entity()
export class User {
    @ObjectIdColumn()
    id!: ObjectId;

    @Column()
    name!: string;

    @Column()
    email!: string;
}
