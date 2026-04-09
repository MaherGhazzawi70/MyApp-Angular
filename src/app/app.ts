import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Posts } from './posts/posts';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Posts],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  posts = [
    {
      id: 1,
      user: 'John Doe',
      content: 'This is my first post!',
      comments: ['Hello, I like it!','Great post!']
    },
    {
      id: 2,
      user: 'Jane Smith',
      content: 'This is my second post!',
      comments: ['Nice post!','Thanks for sharing!']
    }
  ]
}
