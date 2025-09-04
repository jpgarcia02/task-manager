import { Comment } from './DomainComment';
export interface ICommentRepository {
    create(comment: Comment): Promise<Comment>;
    findById(id: number): Promise<Comment | null>;
    findByTaskId(taskId: number): Promise<Comment[]>;
    delete(id: number): Promise<void>;
}
