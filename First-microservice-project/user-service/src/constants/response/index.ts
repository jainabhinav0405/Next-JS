import { IResponseStatusMessage } from 'src/utils/response/response.interface';
import * as UserResponse from './user_response.constants';
import * as ArticleResponse from './article_response.constants';

// Response action name
export const responseName = {
    ...UserResponse.responseName,
    ...ArticleResponse.responseName,
};

// Response information
export const responseInfo: Record<string, IResponseStatusMessage> = {
    ...UserResponse.responseInfo,
    ...ArticleResponse.responseInfo,
};
