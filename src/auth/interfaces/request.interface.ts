import { UserDocument } from "src/users/schemas/user.schema";

export interface RequestWithUser extends Request {
  user: Omit<UserDocument, 'password'>;
}