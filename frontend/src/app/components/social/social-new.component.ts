import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SocialService } from '../../services/social.service';
import { AuthService } from '../../services/auth.service';

export interface Post {
  id: number;
  author_name: string;
  author_position: string;
  title: string;
  content: string;
  image_url?: string;
  likes_count: number;
  comments_count: number;
  created_at: string;
  liked_by_user: boolean;
}

export interface Comment {
  id: number;
  post_id: number;
  author_name: string;
  content: string;
  created_at: string;
}

@Component({
  selector: 'app-social',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="social-container">
      <div class="social-header">
        <h1>🌐 Company Social Network</h1>
        <p>Stay connected with your company community</p>
      </div>

      <!-- Create Post Section -->
      <div class="create-post-section">
        <div class="create-post-card">
          <h3>📝 Share with your team</h3>
          <form [formGroup]="postForm" (ngSubmit)="createPost()">
            <div class="form-group">
              <input type="text" formControlName="title" placeholder="Post title..." class="post-title-input">
            </div>
            <div class="form-group">
              <textarea formControlName="content" placeholder="What's on your mind?" rows="3" class="post-content-input"></textarea>
            </div>
            <div class="post-actions">
              <input type="file" accept="image/*" (change)="onImageUpload($event)" class="file-input">
              <button type="submit" class="btn btn-primary" [disabled]="!postForm.valid">
                📤 Share Post
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Feed Section -->
      <div class="feed">
        <div class="post-card" *ngFor="let post of posts">
          <div class="post-header">
            <div class="author-info">
              <div class="author-avatar">{{getInitials(post.author_name)}}</div>
              <div class="author-details">
                <h4>{{post.author_name}}</h4>
                <p class="author-position">{{post.author_position}}</p>
                <span class="post-date">{{post.created_at | date:'short'}}</span>
              </div>
            </div>
          </div>
          
          <div class="post-content">
            <h3 class="post-title">{{post.title}}</h3>
            <p class="post-text">{{post.content}}</p>
            <img *ngIf="post.image_url" [src]="post.image_url" alt="Post image" class="post-image">
          </div>
          
          <div class="post-stats">
            <span class="stat">👍 {{post.likes_count}} likes</span>
            <span class="stat">💬 {{post.comments_count}} comments</span>
          </div>
          
          <div class="post-actions-bar">
            <button 
              (click)="toggleLike(post)" 
              class="action-btn"
              [class.liked]="post.liked_by_user"
            >
              👍 Like
            </button>
            <button (click)="toggleComments(post.id)" class="action-btn">
              💬 Comment
            </button>
            <button class="action-btn">📤 Share</button>
          </div>

          <!-- Comments Section -->
          <div class="comments-section" *ngIf="showCommentsFor === post.id">
            <div class="add-comment">
              <textarea [(ngModel)]="newComment" placeholder="Write a comment..." rows="2" class="comment-input"></textarea>
              <button (click)="addComment(post.id)" class="btn btn-sm btn-primary">Post Comment</button>
            </div>
            <div class="comments-list">
              <div class="comment" *ngFor="let comment of getCommentsForPost(post.id)">
                <div class="comment-avatar">{{getInitials(comment.author_name)}}</div>
                <div class="comment-content">
                  <strong>{{comment.author_name}}</strong>
                  <p>{{comment.content}}</p>
                  <small>{{comment.created_at | date:'short'}}</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div *ngIf="posts.length === 0" class="no-posts">
          <div class="empty-state">
            <h3>🌟 Welcome to the Company Social Network!</h3>
            <p>No posts to show yet. Start engaging with your company community!</p>
            <p>Share updates, celebrate achievements, and connect with your colleagues.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .social-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }

    .social-header {
      text-align: center;
      margin-bottom: 30px;
    }

    .social-header h1 {
      margin: 0 0 10px 0;
      color: #333;
    }

    .create-post-section {
      margin-bottom: 30px;
    }

    .create-post-card {
      background: white;
      border: 1px solid #ddd;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .create-post-card h3 {
      margin: 0 0 15px 0;
      color: #333;
    }

    .form-group {
      margin-bottom: 15px;
    }

    .post-title-input,
    .post-content-input {
      width: 100%;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 8px;
      font-size: 14px;
      resize: vertical;
    }

    .post-title-input {
      font-weight: 500;
    }

    .post-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .file-input {
      padding: 5px;
    }

    .feed {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .post-card {
      background: white;
      border: 1px solid #ddd;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      transition: box-shadow 0.2s;
    }

    .post-card:hover {
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }

    .post-header {
      margin-bottom: 15px;
    }

    .author-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .author-avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: #007bff;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 16px;
    }

    .author-details h4 {
      margin: 0 0 2px 0;
      font-size: 16px;
      color: #333;
    }

    .author-position {
      margin: 0;
      font-size: 13px;
      color: #666;
    }

    .post-date {
      font-size: 12px;
      color: #888;
    }

    .post-content {
      margin-bottom: 15px;
    }

    .post-title {
      margin: 0 0 10px 0;
      font-size: 18px;
      color: #333;
    }

    .post-text {
      margin: 0 0 15px 0;
      line-height: 1.6;
      color: #555;
    }

    .post-image {
      width: 100%;
      max-height: 400px;
      object-fit: cover;
      border-radius: 8px;
      margin-top: 10px;
    }

    .post-stats {
      display: flex;
      gap: 15px;
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 1px solid #eee;
    }

    .stat {
      font-size: 13px;
      color: #666;
    }

    .post-actions-bar {
      display: flex;
      gap: 15px;
    }

    .action-btn {
      background: none;
      border: none;
      padding: 8px 12px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      color: #666;
      transition: background-color 0.2s;
    }

    .action-btn:hover {
      background: #f8f9fa;
    }

    .action-btn.liked {
      color: #007bff;
    }

    .comments-section {
      margin-top: 15px;
      padding-top: 15px;
      border-top: 1px solid #eee;
    }

    .add-comment {
      display: flex;
      gap: 10px;
      margin-bottom: 15px;
    }

    .comment-input {
      flex: 1;
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 6px;
      resize: vertical;
    }

    .comments-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .comment {
      display: flex;
      gap: 10px;
    }

    .comment-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #28a745;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 12px;
      flex-shrink: 0;
    }

    .comment-content {
      flex: 1;
      background: #f8f9fa;
      padding: 8px 12px;
      border-radius: 8px;
    }

    .comment-content strong {
      color: #333;
    }

    .comment-content p {
      margin: 5px 0;
      color: #555;
    }

    .comment-content small {
      color: #888;
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: #666;
    }

    .empty-state h3 {
      margin-bottom: 15px;
      color: #333;
    }

    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
    }

    .btn-primary {
      background: #007bff;
      color: white;
    }

    .btn-sm {
      padding: 6px 12px;
      font-size: 12px;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    @media (max-width: 768px) {
      .social-container {
        padding: 10px;
      }
      
      .add-comment {
        flex-direction: column;
      }
    }
  `]
})
export class SocialComponent implements OnInit {
  posts: Post[] = [];
  comments: Comment[] = [];
  showCommentsFor: number | null = null;
  newComment: string = '';
  postForm: FormGroup;

  constructor(
    private socialService: SocialService,
    private authService: AuthService,
    private fb: FormBuilder
  ) {
    this.postForm = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadPosts();
    this.loadComments();
  }

  loadPosts() {
    // Mock data - replace with actual API call
    this.posts = [
      {
        id: 1,
        author_name: 'Alice Johnson',
        author_position: 'CEO',
        title: 'Welcome to Mogulz Enterprise Platform!',
        content: 'We are excited to launch our new enterprise platform. This tool will help us connect, collaborate, and grow together as a team. Looking forward to seeing how we use this to strengthen our company culture!',
        likes_count: 25,
        comments_count: 8,
        created_at: '2024-12-01T10:00:00Z',
        liked_by_user: false
      },
      {
        id: 2,
        author_name: 'Bob Smith',
        author_position: 'Engineering Manager',
        title: 'Q4 Development Update',
        content: 'Great progress on our development roadmap this quarter! The team has delivered 3 major features and improved system performance by 40%. Proud of everyone\'s hard work.',
        likes_count: 18,
        comments_count: 5,
        created_at: '2024-11-30T15:30:00Z',
        liked_by_user: true
      },
      {
        id: 3,
        author_name: 'Sarah Wilson',
        author_position: 'HR Manager',
        title: 'Team Building Event Next Friday!',
        content: 'Don\'t forget about our team building event next Friday at the park. We\'ll have games, food, and prizes! RSVP by Wednesday. Looking forward to seeing everyone there! 🎉',
        likes_count: 32,
        comments_count: 12,
        created_at: '2024-11-29T09:15:00Z',
        liked_by_user: false
      }
    ];
  }

  loadComments() {
    // Mock data - replace with actual API call
    this.comments = [
      {
        id: 1,
        post_id: 1,
        author_name: 'Mike Chen',
        content: 'Excited to be part of this journey!',
        created_at: '2024-12-01T11:00:00Z'
      },
      {
        id: 2,
        post_id: 1,
        author_name: 'Emily Davis',
        content: 'This platform looks amazing! Can\'t wait to explore all the features.',
        created_at: '2024-12-01T11:30:00Z'
      }
    ];
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  createPost() {
    if (this.postForm.valid) {
      const newPost: Post = {
        id: Date.now(),
        author_name: 'Current User', // Would come from auth service
        author_position: 'Employee',
        title: this.postForm.value.title,
        content: this.postForm.value.content,
        likes_count: 0,
        comments_count: 0,
        created_at: new Date().toISOString(),
        liked_by_user: false
      };
      
      this.posts.unshift(newPost);
      this.postForm.reset();
      
      // TODO: Replace with actual API call
      console.log('Creating post:', newPost);
    }
  }

  toggleLike(post: Post) {
    post.liked_by_user = !post.liked_by_user;
    post.likes_count += post.liked_by_user ? 1 : -1;
    
    // TODO: Replace with actual API call
    console.log('Toggling like for post:', post.id);
  }

  toggleComments(postId: number) {
    this.showCommentsFor = this.showCommentsFor === postId ? null : postId;
  }

  getCommentsForPost(postId: number): Comment[] {
    return this.comments.filter(comment => comment.post_id === postId);
  }

  addComment(postId: number) {
    if (this.newComment.trim()) {
      const newComment: Comment = {
        id: Date.now(),
        post_id: postId,
        author_name: 'Current User', // Would come from auth service
        content: this.newComment,
        created_at: new Date().toISOString()
      };
      
      this.comments.push(newComment);
      
      // Update comment count
      const post = this.posts.find(p => p.id === postId);
      if (post) {
        post.comments_count++;
      }
      
      this.newComment = '';
      
      // TODO: Replace with actual API call
      console.log('Adding comment:', newComment);
    }
  }

  onImageUpload(event: any) {
    const file = event.target.files[0];
    if (file) {
      // TODO: Implement image upload logic
      console.log('Uploading image:', file);
    }
  }
}
