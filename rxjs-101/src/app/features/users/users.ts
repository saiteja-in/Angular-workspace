import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../service/user.service';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

@Component({
  selector: 'app-users',
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {
  private userService = inject(UserService);
  users: User[] = [];

  ngOnInit() {
    console.log('Fetching users...');
    this.userService.getTodos().subscribe({
      next: (users) => {
        console.log('Received users:', users);
        this.users = users;
      },
      error: (err) => {
        console.error('Error fetching users:', err);
      }
    });
  }
}
