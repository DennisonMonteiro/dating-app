import { AccountService } from './../../../core/services/account-service';
import { Component, inject, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IUserRegister } from '../../../types/user';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  protected creds = {} as IUserRegister;
  private accountService = inject(AccountService);
  cancelRegister = output<boolean>();

  register() {
    this.accountService.register(this.creds).subscribe({
      next: (response) => {
        console.log(response);
        this.cancel();
      },
      error: (error) => console.log(error.message),
    });
  }

  cancel() {
    this.cancelRegister.emit(false);
  }
}
