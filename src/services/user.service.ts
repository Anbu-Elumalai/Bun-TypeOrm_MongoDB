import { AppDataSource } from "../config/db";
import { User } from "../entities/User";
import { ObjectId } from "mongodb";

export class UserService {
  private repo = AppDataSource.getMongoRepository(User);

  async create(data: any) {
    const user = this.repo.create(data);
    return await this.repo.save(user);
  }

  async all() {
    return await this.repo.find();
  }

  async one(id: string) {
    return await this.repo.findOneBy({ _id: new ObjectId(id) } as any);
  }
}
