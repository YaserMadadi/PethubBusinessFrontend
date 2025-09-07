import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { UserMessage, UserMessageService } from '..';



@Component({
  selector: 'core-userMessage-master',
  templateUrl: './userMessage.master.html',
  styleUrls: ['./userMessage.master.scss'],
  providers: [
    UserMessageService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //UserMessageEditUI,        
    //UserMessageDeleteUI,
    // No Item...
  ]
})
export class UserMessageMasterUI extends MasterUI<UserMessage> implements IMasterUI<UserMessage> {

  constructor() {
    super(inject(UserMessageService))
  }


}
