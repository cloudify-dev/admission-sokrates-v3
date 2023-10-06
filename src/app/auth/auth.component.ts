import {Component, OnInit} from '@angular/core';
import {AuthService} from '../@core/api/auth.service';

@Component({
  selector: 'skr-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {

  constructor(
    private authService: AuthService,
  ) {
  }

  ngOnInit(): void {
  }

}
