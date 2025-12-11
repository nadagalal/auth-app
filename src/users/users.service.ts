
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { Model } from 'mongoose';
import { LoggingService } from 'src/logging/logging.service';

@Injectable()
export class UsersService {
private readonly context: string = UsersService.name;

constructor(
@InjectModel(User.name) 
private userModel: Model<UserDocument>,
private readonly loggingService: LoggingService
) {}

  async create(createUserDto: CreateUserDto): Promise<UserDocument> {
    const createdUser = new this.userModel(createUserDto);
    return createdUser.save();
  }

    async findByEmail(email: string): Promise<UserDocument | null> {
       this.loggingService.info(`[${this.context}] - Find User By Email: ${email}`);
        return await this.userModel.findOne({ email }).exec();
     }

     async findUserById(id: string): Promise<UserDocument | null> {
        return await this.userModel.findById(id).exec();
     }
  
}
