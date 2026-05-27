import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from '../../services/user';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm implements OnInit {
  @Input() user: User | null = null;
  @Output() saved = new EventEmitter<string>();
  @Output() cancelled = new EventEmitter<void>();

  errors: { [key: string]: string } = {};

  form = {
    firstName: '',
    lastName: '',
    email: '',
    role: '',
    isActive: true,
  };

  constructor(private userService: UserService) {}

  ngOnInit() {
    if (this.user) {
      this.form = {
        firstName: this.user.firstName,
        lastName: this.user.lastName,
        email: this.user.email,
        role: this.user.role,
        isActive: this.user.isActive,
      };
    }
  }

  validate(): boolean {
    this.errors = {};
    if (!this.form.firstName.trim()) this.errors['firstName'] = 'First name is required';
    if (!this.form.lastName.trim()) this.errors['lastName'] = 'Last name is required';
    if (!this.form.email.trim()) {
      this.errors['email'] = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email)) {
      this.errors['email'] = 'Please enter a valid email address';
    }
    if (!this.form.role) this.errors['role'] = 'Please select a role';
    return Object.keys(this.errors).length === 0;
  }

  save() {
    if (!this.validate()) return;
    if (this.user) {
      this.userService.update(this.user.id, this.form).subscribe({
        next: () =>
          this.saved.emit(`${this.form.firstName} ${this.form.lastName} updated successfully`),
        error: () => console.error('Update failed'),
      });
    } else {
      this.userService.create(this.form).subscribe({
        next: () =>
          this.saved.emit(`${this.form.firstName} ${this.form.lastName} created successfully`),
        error: () => console.error('Create failed'),
      });
    }
  }

  cancel() {
    this.cancelled.emit();
  }
}
