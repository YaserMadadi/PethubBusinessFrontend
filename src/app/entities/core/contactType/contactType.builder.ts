

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { ContactType } from '.';


@Injectable({ providedIn: 'root' })
export class ContactTypeBuilder extends ServiceBuilder<ContactType> implements IServiceBuilder<ContactType> {

  constructor() {
        super();
    }

  
  BuildInstance(): ContactType;
  BuildInstance(id: number): ContactType;
  BuildInstance(id: number, descriptor: string): ContactType;
  BuildInstance(id: number = 0, descriptor: string = ''): ContactType {
    return new ContactType(id, descriptor);
  }

  BuildSeekInstance(): ContactType {
    return ContactTypeBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): ContactType {
    let contactType = new ContactType();
    
    return contactType;
  }
}