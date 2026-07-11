import asyncHandler from "express-async-handler";

import NotFoundException from "../../exceptions/not-found-exception.js";

class UserController {
    constructor(userService) {
        this.userService = userService
    }

    updateById = asyncHandler(async (req, res) => {
        const id = req.params.id;

        const { lastName, firstName } = req.body;

        const user = await this.userService.getById(id);

        if (!user) {
            throw new NotFoundException(`Nu exista niciun utilizator cu ID-ul ${id}!`);
        }

        const updatedUser = await this.userService.updateById(user.id, { lastName, firstName });

        res.json(
            {
                message: 'Datele tale au fost actualizate cu succes!',
                severity: 'success',
                user: updatedUser
            }
        );
    });
}

export default UserController;