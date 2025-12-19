import { Routes } from '@angular/router';
import { TestComponent } from './features/test/test';
import { Users } from './features/users/users';

export const routes: Routes = [
  {path:'test',component:TestComponent},
  {path:'user',component:Users},
];
