import { Exclude, Expose } from 'class-transformer';

export class UserResponseDto {
  @Expose()
  email: string;

  @Expose()
  name: string;

  @Exclude()
  hashedPassword: string;

  @Expose()
  _id: string;
  @Expose()
  createdAt: Date;

  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial); 
  }
}