import { HttpStatus } from '@nestjs/common';
import { IResponseStatusMessage } from 'src/utils/response/response.interface';

export const responseName = {
    USER_CREATED: 'USER_CREATED',
    USERS_SENDED: 'USERS_SENDED',
};

export const responseInfo: Record<string, IResponseStatusMessage> = {
    USER_CREATED: {
        message: 'User created successfully',
        statusCode: HttpStatus.CREATED,
    },
    USERS_SENDED: {
        message: 'Users sended succesfully',
        statusCode: HttpStatus.OK,
    },
};
