import { Tag } from './DomainTag';
export interface ITagRepository {
    create(tag: Tag): Promise<Tag>;
    findById(id: number): Promise<Tag | null>;
    findByName(name: string): Promise<Tag | null>;
    findAll(): Promise<Tag[]>;
    delete(id: number): Promise<void>;
    addTaskTag(taskId: number, tagId: number): Promise<void>;
    removeTaskTag(taskId: number, tagId: number): Promise<void>;
    getTaskTags(taskId: number): Promise<Tag[]>;
}
