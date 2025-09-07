

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { UserMessage } from '.';


@Injectable({ providedIn: 'root' })
export class UserMessageBuilder extends ServiceBuilder<UserMessage> implements IServiceBuilder<UserMessage> {

  constructor() {
        super();
    }

  
  BuildInstance(): UserMessage;
  BuildInstance(id: number): UserMessage;
  BuildInstance(id: number, descriptor: string): UserMessage;
  BuildInstance(id: number = 0, descriptor: string = ''): UserMessage {
    return new UserMessage(id, descriptor);
  }

  BuildSeekInstance(): UserMessage {
    return UserMessageBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): UserMessage {
    let userMessage = new UserMessage();
    userMessage.userProfile = undefined;
		userMessage.messageType = undefined;
		userMessage.sendDate = undefined;
		userMessage.viewDate = undefined;
    return userMessage;
  }
}