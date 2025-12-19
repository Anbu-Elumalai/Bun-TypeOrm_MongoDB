import imageService from "../services/image.service";
import { UserService } from "../services/user.service";
import { paginateResponse } from "../utils/pagination";

const userService = new UserService();

export const UserController = {
  create: async ({ body }: any) => {
    console.log(body, 'aaaaaaaaa');
    await imageService.fileUpload(body.file, 'data', 'test123.jpg', '')
    const result = await userService.create(body);
    console.log(result, 'result');

    return {
      status: 201,
      message: "User created",
      data: result
    };
  },

  list: async () => {
    const data = await userService.all()

    return paginateResponse(10, data, 0, 1, 'Listt')
  },
};
