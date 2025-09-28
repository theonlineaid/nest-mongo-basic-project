import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './schemas/user.schema';

@Module({
    imports: [MongooseModule.forFeature([{name: User.name, schema: UserSchema }])], // Add your user schema here
    providers: [UserService],
    exports: [UserService], // Export UserService to be used in other modules
})
export class UserModule { }
