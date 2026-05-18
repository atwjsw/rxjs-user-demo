import {
  Component,
  inject,
  OnInit
} from '@angular/core';

import {
  User,
  UserService
} from '../user.service';
import { CommonModule } from '@angular/common';



@Component({

  selector: 'app-user-summary',

  templateUrl:
    './user-summary.component.html',
  
  standalone: true,
  styleUrls:
    ['./user-summary.component.css'],
  imports: [CommonModule]
})
export class UserSummaryComponent
  implements OnInit {

  private readonly userService =
    inject(UserService);

  user: User | null = null;

  status: 'pending' | 'success' | 'failure' = 'pending';

  ngOnInit(): void {

    this.userService.userState$.subscribe(state => {
      this.user = state.user;
      this.status = state.status;
    });    

  }

}