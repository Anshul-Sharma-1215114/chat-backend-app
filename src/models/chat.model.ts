import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/db";

export class Chat extends Model {
    public id!: string;
    public userAId!: string;
    public userBId!: string;
}

Chat.init({
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    userAId: DataTypes.UUID,
    userBId: DataTypes.UUID
    }, {
    sequelize,
    modelName: "Chat"
})