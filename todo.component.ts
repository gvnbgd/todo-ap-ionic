import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonList, IonItem, IonLabel, IonButton, 
  IonIcon, IonButtons, IonInput, IonFab, IonFabButton, IonSearchbar, IonSegment, IonSegmentButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { addOutline, trashOutline, checkmarkCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss'],
  standalone: true,
  imports: [IonSegmentButton, IonSegment, IonSearchbar, 
    CommonModule, IonHeader, IonToolbar, IonTitle, 
    IonContent, IonList, IonItem, IonLabel, 
    IonButton, IonIcon, IonButtons, IonInput, 
    IonFab, IonFabButton
  ]
})
export class TodoComponent {
  // Твоя база завдань
  todos = [
    { title: 'Завершити лабу', completed: false },
    { title: 'Налаштувати сервер Python', completed: true }
  ];

  constructor() {
    // Реєструємо іконки для використання в HTML
    addIcons({ addOutline, trashOutline, checkmarkCircleOutline });
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
  }

  toggleTodo(index: number) {
    this.todos[index].completed = !this.todos[index].completed;
  }
}