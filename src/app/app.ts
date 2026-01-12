import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Item } from './type';
import { ItemComponent } from "./components/item/item";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ItemComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  componentTitle = 'My To Do List';

  filter: 'all' | 'active' | 'done' = 'all';

  allItems = signal([
    { description: 'eat', done: true },
    { description: 'sleep', done: false },
    { description: 'play', done: false },
    { description: 'laugh', done: false },
  ])

  items = computed(() => {
    if (this.filter === 'all') {
      return this.allItems();
    }
    return this.allItems().filter(item => this.filter === 'done' ? item.done : !item.done);
  })

  addItem(description: string) {
    if(!description) return

    this.allItems().unshift({
      description,
      done: false
    })
  }

  remove(item: Item) {
    this.allItems().splice(this.allItems().indexOf(item), 1)
  }
}
