import { Injectable } from '@nestjs/common';
import { registerDto } from 'src/auth/auth.controller';

export class User {
  id: number;
  name: string;
  email: string;
  password: string;
}

@Injectable()
export class UserService {
  private users: Array<User> = [
    { id: 1, name: 'John Doe', email: 'johndoe@mail.com', password: 'password123' },
    { id: 2, name: 'Jane Doe', email: 'janedoe@mail.com', password: 'password456' },
  ];

  create(user: registerDto): User {
    const newUser = { ...user, id: this.users.length + 1 };
    this.users.push(newUser);
    return newUser;
  }

  find(email: string): User | null {
    return this.users.find(user => user.email === email) || null;
  }
}
