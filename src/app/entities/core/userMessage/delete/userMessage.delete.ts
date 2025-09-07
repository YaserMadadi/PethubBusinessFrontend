

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { UserMessage, UserMessageService } from '..';


@Component({
  selector: 'core-userMessage-delete',
  templateUrl: './userMessage.delete.html',
  styleUrls: ['./userMessage.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class UserMessageDeleteUI extends DeleteUI<UserMessage> implements IDeleteUI<UserMessage> {

  constructor() {
    super(inject(UserMessageService));
  }

}
