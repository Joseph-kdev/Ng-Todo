import { CommonModule } from '@angular/common';
import { Component, EventEmitter, input, Input, output, Output } from '@angular/core';
import { Item } from '../../type';

@Component({
  selector: 'app-item',
  imports: [CommonModule],
  templateUrl: './item.html',
  styleUrl: './item.css',
})
export class ItemComponent {
  editable = false

  readonly item = input.required<Item>()
  remove = output<Item>()

  saveItem(description: string) {
    if(!description) return

    this.editable = false
    this.item().description = description
  }
}
