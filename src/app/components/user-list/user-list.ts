import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService, User, PaginatedResult } from '../../services/user';
import { UserForm } from '../user-form/user-form';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, UserForm],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {
  users: User[] = [];
  total = 0;
  page = 1;
  limit = 10;
  totalPages = 0;
  showForm = false;
  editingUser: User | null = null;

  toast: { message: string; type: 'success' | 'error' } | null = null;
  private toastTimeout: any;

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAll(this.page, this.limit).subscribe({
      next: (res: PaginatedResult) => {
        this.users = res.data;
        this.total = res.total;
        this.totalPages = res.totalPages;
        this.cdr.detectChanges();
      },
      error: () => this.showToast('Failed to load users', 'error'),
    });
  }

  showToast(message: string, type: 'success' | 'error' = 'success') {
    clearTimeout(this.toastTimeout);
    this.toast = { message, type };
    this.cdr.detectChanges();
    this.toastTimeout = setTimeout(() => {
      this.toast = null;
      this.cdr.detectChanges();
    }, 3000);
  }

  openCreate() {
    this.editingUser = null;
    this.showForm = true;
  }

  openEdit(user: User) {
    this.editingUser = user;
    this.showForm = true;
  }

  deleteUser(id: string, name: string) {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      this.userService.delete(id).subscribe({
        next: () => {
          this.showToast(`${name} deleted successfully`);
          this.loadUsers();
        },
        error: () => this.showToast('Failed to delete user', 'error'),
      });
    }
  }

  onFormSaved(message: string) {
    this.showForm = false;
    this.showToast(message);
    this.loadUsers();
  }

  onFormCancelled() {
    this.showForm = false;
  }

  goToPage(p: number) {
    this.page = p;
    this.loadUsers();
  }
}
