import { Injectable } from '@nestjs/common';
import { BaseRepository } from 'src/utils/base-repository/base_repository.repository';
import { Article } from '../entity/article.entity';

@Injectable()
export class ArticleRepository extends BaseRepository<Article> {
    constructor() {
        super(Article);
    }
}
