import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

export interface Post {
  id: number;
  author: {
    id: number;
    name: string;
    role: string;
    avatar?: string;
  };
  content: string;
  timestamp: Date;
  likes: number;
  comments: Comment[];
  isLiked: boolean;
  images?: string[];
}

export interface Comment {
  id: number;
  author: {
    id: number;
    name: string;
    avatar?: string;
  };
  content: string;
  timestamp: Date;
}

@Component({
  selector: 'app-social',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="social-container">
      <div class="social-header">
        <h1>🌐 Social Feed</h1>
        <p>Connect and share with your team</p>
      </div>

      <!-- Create Post Section -->
      <div class="create-post-card">
        <div class="post-creator-header">
          <div class="user-avatar">{{getUserInitials()}}</div>
          <div class="user-info">
            <span class="user-name">{{currentUser?.firstName || 'John'}} {{currentUser?.lastName || 'Doe'}}</span>
            <span class="user-role">{{currentUser?.role || 'Employee'}}</span>
          </div>
        </div>
        
        <div class="post-input-section">
          <textarea 
            [(ngModel)]="newPostContent" 
            placeholder="What's happening in your work today? Share an update, ask a question, or celebrate an achievement..."
            class="post-textarea"
            rows="3"
          ></textarea>
          
          <div class="post-actions">
            <div class="post-options">
              <button class="post-option-btn">
                <span class="option-icon">📷</span>
                Photo
              </button>
              <button class="post-option-btn">
                <span class="option-icon">📊</span>
                Poll
              </button>
              <button class="post-option-btn">
                <span class="option-icon">🎯</span>
                Event
              </button>
            </div>
            <button 
              class="post-btn" 
              (click)="createPost()" 
              [disabled]="!newPostContent.trim()"
            >
              <span class="btn-icon">📤</span>
              Share Post
            </button>
          </div>
        </div>
      </div>

      <!-- Filters and Sorting -->
      <div class="feed-controls">
        <div class="filter-tabs">
          <button 
            class="filter-tab" 
            [class.active]="activeFilter === 'all'"
            (click)="activeFilter = 'all'"
          >
            All Posts
          </button>
          <button 
            class="filter-tab" 
            [class.active]="activeFilter === 'following'"
            (click)="activeFilter = 'following'"
          >
            Following
          </button>
          <button 
            class="filter-tab" 
            [class.active]="activeFilter === 'trending'"
            (click)="activeFilter = 'trending'"
          >
            🔥 Trending
          </button>
        </div>
        
        <div class="sort-options">
          <select [(ngModel)]="sortBy" class="sort-select">
            <option value="recent">Most Recent</option>
            <option value="popular">Most Popular</option>
            <option value="comments">Most Comments</option>
          </select>
        </div>
      </div>

      <!-- Posts Feed -->
      <div class="posts-feed">
        <div class="post-card" *ngFor="let post of getFilteredPosts(); trackBy: trackByPostId">
          <div class="post-header">
            <div class="post-author">
              <div class="author-avatar">{{getAuthorInitials(post.author)}}</div>
              <div class="author-info">
                <span class="author-name">{{post.author.name}}</span>
                <span class="author-role">{{post.author.role}}</span>
                <span class="post-time">{{getTimeAgo(post.timestamp)}}</span>
              </div>
            </div>
            <button class="post-menu-btn">⋯</button>
          </div>
          
          <div class="post-content">
            <p [innerHTML]="formatPostContent(post.content)"></p>
            <div class="post-images" *ngIf="post.images && post.images.length > 0">
              <img *ngFor="let image of post.images" [src]="image" [alt]="'Post image'" class="post-image">
            </div>
          </div>
          
          <div class="post-stats">
            <span class="stat-item">
              <span class="stat-icon">❤️</span>
              {{post.likes}} likes
            </span>
            <span class="stat-item">
              <span class="stat-icon">💬</span>
              {{post.comments.length}} comments
            </span>
          </div>
          
          <div class="post-actions">
            <button 
              class="action-btn" 
              [class.active]="post.isLiked"
              (click)="toggleLike(post)"
            >
              <span class="action-icon">{{post.isLiked ? '❤️' : '🤍'}}</span>
              Like
            </button>
            <button class="action-btn" (click)="toggleComments(post.id)">
              <span class="action-icon">💬</span>
              Comment
            </button>
            <button class="action-btn">
              <span class="action-icon">📤</span>
              Share
            </button>
          </div>
          
          <!-- Comments Section -->
          <div class="comments-section" *ngIf="expandedComments.has(post.id)">
            <div class="add-comment">
              <div class="comment-avatar">{{getUserInitials()}}</div>
              <input 
                type="text" 
                [(ngModel)]="newComments[post.id]" 
                placeholder="Write a comment..."
                class="comment-input"
                (keyup.enter)="addComment(post.id)"
              >
              <button 
                class="comment-btn" 
                (click)="addComment(post.id)"
                [disabled]="!newComments[post.id] || !newComments[post.id].trim()"
              >
                Send
              </button>
            </div>
            
            <div class="comments-list">
              <div class="comment" *ngFor="let comment of post.comments">
                <div class="comment-avatar">{{getAuthorInitials(comment.author)}}</div>
                <div class="comment-content">
                  <div class="comment-header">
                    <span class="comment-author">{{comment.author.name}}</span>
                    <span class="comment-time">{{getTimeAgo(comment.timestamp)}}</span>
                  </div>
                  <p class="comment-text">{{comment.content}}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div class="loading-section" *ngIf="isLoading">
        <div class="loading-spinner"></div>
        <p>Loading more posts...</p>
      </div>

      <!-- Empty State -->
      <div class="empty-state" *ngIf="posts.length === 0 && !isLoading">
        <div class="empty-icon">🌟</div>
        <h3>No posts yet</h3>
        <p>Be the first to share something with your team!</p>
      </div>
    </div>
  `,
  styles: [`
    * {
      box-sizing: border-box;
    }

    .social-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
      animation: fadeIn 0.6s ease-out;
      max-width: 100%;
      overflow-x: hidden;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .social-header {
      text-align: center;
      margin-bottom: 30px;
      color: white;
    }

    .social-header h1 {
      font-size: 2.5rem;
      font-weight: 700;
      margin: 0 0 10px 0;
      text-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    }

    .social-header p {
      font-size: 1.1rem;
      opacity: 0.9;
      margin: 0;
    }

    .create-post-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      border-radius: 20px;
      padding: 25px;
      margin-bottom: 25px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      animation: slideUp 0.4s ease-out;
      box-sizing: border-box;
      width: 100%;
      max-width: 100%;
    }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .post-creator-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
    }

    .user-avatar, .author-avatar, .comment-avatar {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 0.9rem;
      flex-shrink: 0;
    }

    .user-info, .author-info {
      display: flex;
      flex-direction: column;
    }

    .user-name, .author-name {
      font-weight: 600;
      color: #2d3748;
      font-size: 0.95rem;
    }

    .user-role, .author-role {
      font-size: 0.8rem;
      color: #667eea;
      font-weight: 500;
    }

    .post-input-section {
      width: 100%;
      box-sizing: border-box;
    }

    .post-textarea {
      width: 100%;
      max-width: 100%;
      border: 2px solid #e2e8f0;
      border-radius: 12px;
      padding: 15px;
      font-size: 1rem;
      resize: vertical;
      min-height: 80px;
      background: rgba(255, 255, 255, 0.8);
      transition: all 0.3s ease;
      box-sizing: border-box;
      font-family: inherit;
    }

    .post-textarea:focus {
      outline: none;
      border-color: #667eea;
      background: white;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .post-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 15px;
    }

    .post-options {
      display: flex;
      gap: 10px;
    }

    .post-option-btn {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 12px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.8);
      color: #4a5568;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 0.9rem;
    }

    .post-option-btn:hover {
      background: white;
      border-color: #cbd5e0;
    }

    .post-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }

    .post-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
    }

    .post-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .feed-controls {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 25px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 15px;
      padding: 15px 20px;
    }

    .filter-tabs {
      display: flex;
      gap: 10px;
    }

    .filter-tab {
      padding: 8px 16px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.1);
      color: white;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .filter-tab.active,
    .filter-tab:hover {
      background: rgba(255, 255, 255, 0.2);
      border-color: rgba(255, 255, 255, 0.5);
    }

    .sort-select {
      padding: 8px 12px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.1);
      color: white;
      backdrop-filter: blur(10px);
    }

    .posts-feed {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .post-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      border-radius: 16px;
      padding: 25px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      transition: all 0.3s ease;
      animation: slideUp 0.4s ease-out;
    }

    .post-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
    }

    .post-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 15px;
    }

    .post-author {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .post-time {
      font-size: 0.75rem;
      color: #a0aec0;
    }

    .post-menu-btn {
      background: none;
      border: none;
      font-size: 1.2rem;
      color: #a0aec0;
      cursor: pointer;
      padding: 5px;
      border-radius: 5px;
      transition: all 0.3s ease;
    }

    .post-menu-btn:hover {
      background: rgba(160, 174, 192, 0.1);
    }

    .post-content {
      margin-bottom: 15px;
    }

    .post-content p {
      color: #2d3748;
      line-height: 1.6;
      margin: 0;
    }

    .post-images {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 10px;
      margin-top: 15px;
    }

    .post-image {
      width: 100%;
      height: 200px;
      object-fit: cover;
      border-radius: 10px;
    }

    .post-stats {
      display: flex;
      gap: 20px;
      margin-bottom: 15px;
      padding-bottom: 15px;
      border-bottom: 1px solid #e2e8f0;
    }

    .stat-item {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 0.9rem;
      color: #6b7280;
    }

    .post-actions {
      display: flex;
      gap: 10px;
    }

    .action-btn {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 10px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.8);
      color: #4a5568;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .action-btn:hover {
      background: white;
      border-color: #cbd5e0;
    }

    .action-btn.active {
      color: #e53e3e;
      border-color: #e53e3e;
      background: rgba(229, 62, 62, 0.1);
    }

    .comments-section {
      margin-top: 20px;
      padding-top: 20px;
      border-top: 1px solid #e2e8f0;
    }

    .add-comment {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 15px;
    }

    .comment-input {
      flex: 1;
      padding: 10px 15px;
      border: 1px solid #e2e8f0;
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.8);
      font-size: 0.9rem;
    }

    .comment-input:focus {
      outline: none;
      border-color: #667eea;
      background: white;
    }

    .comment-btn {
      padding: 10px 15px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 15px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .comment-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .comments-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .comment {
      display: flex;
      gap: 10px;
    }

    .comment-content {
      flex: 1;
      background: rgba(247, 250, 252, 0.8);
      border-radius: 10px;
      padding: 12px;
    }

    .comment-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 5px;
    }

    .comment-author {
      font-weight: 600;
      color: #2d3748;
      font-size: 0.9rem;
    }

    .comment-time {
      font-size: 0.75rem;
      color: #a0aec0;
    }

    .comment-text {
      color: #4a5568;
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.4;
    }

    .loading-section {
      text-align: center;
      padding: 30px;
      color: white;
    }

    .loading-spinner {
      width: 40px;
      height: 40px;
      border: 3px solid rgba(255, 255, 255, 0.3);
      border-top: 3px solid white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 15px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: white;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 20px;
    }

    .empty-state h3 {
      font-size: 1.5rem;
      margin: 0 0 10px 0;
    }

    .empty-state p {
      opacity: 0.8;
      margin: 0;
    }

    @media (max-width: 768px) {
      .social-container {
        padding: 15px;
      }
      
      .create-post-card,
      .post-card {
        padding: 20px;
      }
      
      .feed-controls {
        flex-direction: column;
        gap: 15px;
        align-items: stretch;
      }
      
      .filter-tabs {
        justify-content: center;
      }
      
      .post-options {
        flex-wrap: wrap;
      }
      
      .post-actions {
        flex-direction: column;
        gap: 10px;
      }
      
      .post-textarea {
        font-size: 16px; /* Prevents zoom on iOS */
        padding: 12px;
        min-height: 100px;
      }
      
      .post-option-btn {
        font-size: 0.8rem;
        padding: 6px 10px;
      }
      
      .action-btn {
        padding: 12px;
      }
      
      .social-header h1 {
        font-size: 2rem;
      }
    }

    @media (max-width: 480px) {
      .social-container {
        padding: 10px;
      }
      
      .create-post-card,
      .post-card {
        padding: 15px;
        margin-bottom: 15px;
      }
      
      .post-textarea {
        padding: 10px;
        font-size: 16px;
        min-height: 80px;
      }
      
      .post-option-btn {
        font-size: 0.75rem;
        padding: 4px 8px;
      }
      
      .post-btn {
        padding: 10px 16px;
        font-size: 0.9rem;
      }
    }
  `]
})
export class SocialComponent implements OnInit {
  currentUser: any = null;
  newPostContent: string = '';
  posts: Post[] = [];
  activeFilter: string = 'all';
  sortBy: string = 'recent';
  isLoading: boolean = false;
  expandedComments: Set<number> = new Set();
  newComments: { [postId: number]: string } = {};

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
      console.log('Current user in social component:', user); // Debug log
    });
    this.loadPosts();
  }

  loadPosts() {
    // Mock data - replace with actual API call
    this.posts = [
      {
        id: 1,
        author: {
          id: 1,
          name: 'Sarah Johnson',
          role: 'Product Manager'
        },
        content: 'Just completed our Q4 planning session! 🎯 Excited about the new features we\'ll be shipping. The team collaboration was outstanding and I\'m confident we\'re heading in the right direction.',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        likes: 12,
        comments: [
          {
            id: 1,
            author: { id: 2, name: 'Mike Chen' },
            content: 'Great job leading the session, Sarah! Looking forward to working on these features.',
            timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000)
          }
        ],
        isLiked: false
      },
      {
        id: 2,
        author: {
          id: 3,
          name: 'Alex Rodriguez',
          role: 'Software Engineer'
        },
        content: 'Deployed the new authentication system today! 🚀 Much more secure and user-friendly. Thanks to the amazing QA team for thorough testing.',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
        likes: 8,
        comments: [],
        isLiked: true
      },
      {
        id: 3,
        author: {
          id: 4,
          name: 'Emily Zhang',
          role: 'UX Designer'
        },
        content: 'Working on some exciting wireframes for our mobile app redesign! 📱✨ The user research insights are really shaping the direction. Can\'t wait to share the prototypes with everyone.',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
        likes: 15,
        comments: [
          {
            id: 2,
            author: { id: 5, name: 'David Kim' },
            content: 'The wireframes look fantastic! The new user flow is much more intuitive.',
            timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000)
          },
          {
            id: 3,
            author: { id: 6, name: 'Lisa Wang' },
            content: 'Love the attention to accessibility in the new design!',
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000)
          }
        ],
        isLiked: false
      }
    ];
  }

  createPost() {
    if (!this.newPostContent.trim()) return;

    const newPost: Post = {
      id: Date.now(),
      author: {
        id: this.currentUser?.id || 0,
        name: `${this.currentUser?.firstName} ${this.currentUser?.lastName}`,
        role: this.currentUser?.role || 'Employee'
      },
      content: this.newPostContent,
      timestamp: new Date(),
      likes: 0,
      comments: [],
      isLiked: false
    };

    this.posts.unshift(newPost);
    this.newPostContent = '';
  }

  toggleLike(post: Post) {
    post.isLiked = !post.isLiked;
    post.likes += post.isLiked ? 1 : -1;
  }

  toggleComments(postId: number) {
    if (this.expandedComments.has(postId)) {
      this.expandedComments.delete(postId);
    } else {
      this.expandedComments.add(postId);
    }
  }

  addComment(postId: number) {
    const commentContent = this.newComments[postId];
    if (!commentContent?.trim()) return;

    const post = this.posts.find(p => p.id === postId);
    if (!post) return;

    const newComment: Comment = {
      id: Date.now(),
      author: {
        id: this.currentUser?.id || 0,
        name: `${this.currentUser?.firstName} ${this.currentUser?.lastName}`
      },
      content: commentContent,
      timestamp: new Date()
    };

    post.comments.push(newComment);
    this.newComments[postId] = '';
  }

  getFilteredPosts(): Post[] {
    let filtered = [...this.posts];

    // Apply filters
    switch (this.activeFilter) {
      case 'following':
        // Filter by followed users (mock implementation)
        break;
      case 'trending':
        // Filter trending posts (high engagement)
        filtered = filtered.filter(p => p.likes > 10 || p.comments.length > 2);
        break;
    }

    // Apply sorting
    switch (this.sortBy) {
      case 'popular':
        filtered.sort((a, b) => b.likes - a.likes);
        break;
      case 'comments':
        filtered.sort((a, b) => b.comments.length - a.comments.length);
        break;
      default: // recent
        filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    }

    return filtered;
  }

  getUserInitials(): string {
    if (!this.currentUser?.firstName && !this.currentUser?.lastName) return 'JD';
    const first = this.currentUser?.firstName?.[0] || 'J';
    const last = this.currentUser?.lastName?.[0] || 'D';
    return (first + last).toUpperCase();
  }

  getAuthorInitials(author: any): string {
    const names = author.name.split(' ');
    return names.map((n: string) => n[0]).join('').toUpperCase().substring(0, 2);
  }

  getTimeAgo(timestamp: Date): string {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  }

  formatPostContent(content: string): string {
    // Simple hashtag and mention formatting
    return content
      .replace(/#(\w+)/g, '<span style="color: #667eea; font-weight: 500;">#$1</span>')
      .replace(/@(\w+)/g, '<span style="color: #764ba2; font-weight: 500;">@$1</span>');
  }

  trackByPostId(index: number, post: Post): number {
    return post.id;
  }
}
