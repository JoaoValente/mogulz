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
          
          <div class="post-actions">
            <button 
              (click)="toggleLike(post)" 
              class="action-btn"
              [class.liked]="post.liked_by_user"
            >
              {{post.liked_by_user ? '👍' : '👍'}} Like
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

      <!-- Trending Section -->
      <div class="sidebar">
        <div class="trending-section">
          <h3>🔥 Trending Topics</h3>
          <div class="trending-list">
            <div class="trending-item">#ProjectLaunch</div>
            <div class="trending-item">#TeamBuilding</div>
            <div class="trending-item">#Innovation</div>
            <div class="trending-item">#CompanyNews</div>
          </div>
        </div>

        <div class="active-users-section">
          <h3>👥 Active Colleagues</h3>
          <div class="user-list">
            <div class="user-item" *ngFor="let user of activeUsers">
              <div class="user-avatar">{{getInitials(user.name)}}</div>
              <div class="user-info">
                <span class="user-name">{{user.name}}</span>
                <span class="user-status">{{user.status}}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .social-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    .social-header {
      text-align: center;
      margin-bottom: 30px;
    }

    .post-card {
      background: white;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 20px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .post-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
    }

    .post-header h3 {
      margin: 0;
      color: #333;
    }

    .post-date {
      color: #666;
      font-size: 14px;
    }

    .post-content p {
      margin-bottom: 15px;
      line-height: 1.6;
    }

    .post-image {
      max-width: 100%;
      border-radius: 8px;
    }

    .post-actions {
      display: flex;
      gap: 15px;
      padding-top: 15px;
      border-top: 1px solid #eee;
    }

    .like-btn, .comment-btn {
      background: none;
      border: none;
      padding: 8px 12px;
      border-radius: 6px;
      cursor: pointer;
      transition: background 0.3s;
    }

    .like-btn:hover, .comment-btn:hover {
      background: #f0f0f0;
    }

    .no-posts {
      text-align: center;
      padding: 40px;
      color: #666;
    }
  `]
})
export class SocialComponent implements OnInit {
  posts: Post[] = [];

  constructor(
    private socialService: SocialService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.socialService.getFeed().subscribe({
      next: (posts: any) => {
        this.posts = posts;
      },
      error: (error: any) => {
        console.error('Failed to load posts:', error);
        // Mock data for demo
        this.posts = [
          {
            id: 1,
            title: 'Welcome to Mogulz!',
            content: 'We are excited to launch our new enterprise platform. Connect, collaborate, and grow together!',
            authorId: 1,
            companyId: 1,
            likesCount: 15,
            isVisible: true,
            createdAt: new Date().toISOString()
          }
        ];
      }
    });
  }

  likePost(postId: number) {
    this.socialService.likePost(postId).subscribe({
      next: (result: any) => {
        this.loadPosts(); // Refresh posts
      },
      error: (error: any) => {
        console.error('Failed to like post:', error);
      }
    });
  }
}
