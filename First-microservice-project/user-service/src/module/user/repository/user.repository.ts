import { Injectable } from '@nestjs/common';
import { BaseRepository } from 'src/utils/base-repository/base_repository.repository';
import { UserEntity } from '../entity/user.entity';

// user repository setup
@Injectable()
export class UserRepository extends BaseRepository<UserEntity> {
    constructor() {
        super(UserEntity);
    }
}
