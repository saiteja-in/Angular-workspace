import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-test',
  imports: [],
  templateUrl: './test.html',
  styleUrl: './test.css',
})
export class TestComponent implements OnInit {
  users = {
    data: [
      {
        id: 1,
        status: 'active',
        age: 19,
      },
      {
        id: 2,
        status: 'inactive',
        age: 21,
      },
      {
        id: 3,
        status: 'active',
        age: 12,
      },
    ],
  };

  observable = new Observable((subscriber) => {
    subscriber.next(this.users);
  })
  .pipe(
    //1st operator
    map((value: any) => {
      console.log('Step 1 - Extracting data array:', value.data);
      return value.data;
    }),
    //2nd operator
    map((value: any) => {
      const activeUsers = value.filter((user: any) => user.status === 'active');
      console.log('Step 2 - Filtered active users:', activeUsers);
      return activeUsers;
    })
  );

  observer = {
    next: (value: any) => {
      console.log('Observer received value:', value);
    },
    error: (err: any) => {
      console.log('Observer got error:', err);
    },
    complete: () => {
      console.log('Observer: Stream completed!');
    },
  };

  ngOnInit() {
    this.observable.subscribe(this.observer);
  }
}
