export declare class Tag {
    name: string;
    color: string;
    id?: number;
    createdAt: Date;
    constructor(name: string, color?: string);
    toJSON(): {
        id: number | undefined;
        name: string;
        color: string;
        createdAt: Date;
    };
}
