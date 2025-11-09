export interface Task {
  id: number;
  title: string;
}

export class TaskModel {
  private static tasks: Task[] = [];

  static getAll(): Task[] {
    return this.tasks;
  }

  static create(title: string): Task {
    const newTask = { id: Date.now(), title };
    this.tasks.push(newTask);
    return newTask;
  }

  static delete(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}
