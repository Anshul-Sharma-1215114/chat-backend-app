import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("chat_app","root","devsql@243",{
    host: "localhost",
    dialect: "mysql",
    logging: false,
});