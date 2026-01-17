import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostService } from '../../services/post.service';
import { CreatePostRequest } from '../../models/create-post-request';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './posts.component.html'
})
export class PostsComponent implements OnInit {
  posts: any[] = [];
  pageNumber = 1;
  pageSize = 10;
  totalPages = 0;
  creating: CreatePostRequest = { title: '', excerpt: '', context: '', publishStatus: false, tags: [] };
  error = '';
  Math = Math;

  constructor(private postService: PostService, public auth: AuthService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.postService.getPosts(this.pageNumber, this.pageSize).subscribe({
      next: (res) => {
        this.posts = res.items || res.items || res.items || res.items || res.items || res.items;
        // support different casing: try common shapes
        this.posts = res.items ?? res.Items ?? res.Items ?? res.items ?? res;
        this.totalPages = res.totalPages ?? res.TotalPages ?? Math.ceil((res.totalCount ?? res.TotalCount ?? this.posts.length)/this.pageSize);
      },
      error: (err) => (this.error = err?.error?.message || 'Failed to load posts')
    });
  }

  create() {
    this.postService.createPost(this.creating).subscribe({
      next: () => {
        this.creating = { title: '', excerpt: '', context: '', publishStatus: false, tags: [] };
        this.load();
      },
      error: (err) => (this.error = err?.error?.message || 'Create failed')
    });
  }

  updateTags(value: any) {
    const stringValue = typeof value === 'string' ? value : '';
    this.creating.tags = stringValue.split(',').map(t => t.trim()).filter(t => t);
  }

  formatTags(tags: any[]): string {
    return tags.map(t => typeof t === 'string' ? t : (t.name ?? t)).join(', ');
  }

  logout() {
    this.auth.logout();
    window.location.href = '/login';
  }
}