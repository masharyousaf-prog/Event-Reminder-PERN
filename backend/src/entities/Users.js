import { EntitySchema } from "typeorm";

const User = new EntitySchema({
    name: "User",
    tableName: "users",
    columns: {
        id: {
            primary: true,
            type: "int",
            generated: true
        },
        name: {
            type: "varchar"
        },
        email: {
            type: "varchar",
            unique: true
        },
        password: {
            type: "varchar"
        },
        refreshToken: {
            type: "varchar",
            nullable: "true"
        },
       
    },
    relations: {
        event: {
            type: "one-to-many",
            target: "Event",
            inverseSide: "user"
        }
    }
});

export default User;