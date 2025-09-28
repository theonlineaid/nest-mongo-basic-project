
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Role } from '../user.types';

export type UserDocument = HydratedDocument<User>;


@Schema()
export class User {

    _id: string;


    @Prop({ required: true })
    fname: string;

    @Prop({ required: true, unique: true })
    username: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true, minlength: 8, select: false })
    password: string;

    @Prop({ default: Role.User })
    role: string

    @Prop({ select: false, default: null })
    refreshToken?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
