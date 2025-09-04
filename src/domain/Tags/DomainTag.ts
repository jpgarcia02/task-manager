export class Tag {
  id?: number;
  createdAt: Date;

  constructor(
    public name: string,
    public color: string = '#000000'
  ) {
    this.createdAt = new Date();
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      color: this.color,
      createdAt: this.createdAt
    };
  }
}
