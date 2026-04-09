import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts {
  @Input() userPosts: any[] = [];
  likedPosts: Set<number> = new Set();
  newComment: string = '';
  likePost(postId: number): void {
  if(this.likedPosts.has(postId)) {
    this.likedPosts.delete(postId);
  } else {
    this.likedPosts.add(postId);
  }
 }
 addComment(postId: number): void{
  const post = this.userPosts.find(p => p.id === postId);
  if(post && this.newComment.trim()) {
    post.comments.push(this.newComment.trim());
    this.newComment = '';
  }else{
    alert('Please enter a comment before adding.');
  }
 }
}
