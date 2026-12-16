import { Component, Input, Output, EventEmitter } from "@angular/core";
import { Task } from "./models/task.model";

@Component({
  selector: "app-task",
  styleUrls: ["./task.component.css"],
  template: `
    <div class="list-item {{ task?.state }}">
      <button type="button" class="task-archive" [attr.aria-label]="'archiveTask-' + task?.id"
        [attr.aria-pressed]="task?.state === 'TASK_ARCHIVED'" (click)="onArchive(task?.id)">
        <span aria-hidden="true">{{ task?.state === 'TASK_ARCHIVED' ? '✓' : '○' }}</span>
      </button>
      <label
        [attr.aria-label]="task?.title + ''"
        for="title-{{ task?.id }}"
        class="title"
      >
        <input
          type="text"
          [value]="task?.title"
          readonly="true"
          id="title-{{ task?.id }}"
          name="title-{{ task?.id }}"
          placeholder="Input title"
        />
      </label>
      <button
        *ngIf="task?.state !== 'TASK_ARCHIVED'"
        type="button"
        class="pin-button"
        [attr.aria-pressed]="task?.state === 'TASK_PINNED'"
        [attr.aria-label]="'pinTask-' + task?.id"
        (click)="onPin(task?.id)"
      >
        <span aria-hidden="true">★</span>
      </button>
    </div>
  `,
})
export default class TaskComponent {
  /**
   * The shape of the task object
   */
  @Input() task?: Task;

  // tslint:disable-next-line: no-output-on-prefix
  @Output()
  onPinTask = new EventEmitter<Event>();

  // tslint:disable-next-line: no-output-on-prefix
  @Output()
  onArchiveTask = new EventEmitter<Event>();

  /**
   * @ignore
   * Component method to trigger the onPin event
   * @param id string
   */
  onPin(id: any) {
    this.onPinTask.emit(id);
  }
  /**
   * @ignore
   * Component method to trigger the onArchive event
   * @param id string
   */
  onArchive(id: any) {
    this.onArchiveTask.emit(id);
  }
}
