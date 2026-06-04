import { EntitySchema, JoinColumn } from "typeorm";

const Event = new EntitySchema({
    name: "Event",
    tableName: "events",
    columns:{
        id:{
            generated: true,
            primary: true,
            type: "int"
        },
        title:{
            type: "varchar",
            nullable: false
        },
        description:{
            type: "varchar",
            nullable: true
        },
        reminderTime:{
            type: "timestamp"
        }

    },
    relations:{
        user:{
            type: "many-to-one",
            target: "User",
            inverseSide: "event",
            onDelete: "CASCADE",
            joinColumn:{
                name: "userId"
            }
        }
    }
})

export default Event