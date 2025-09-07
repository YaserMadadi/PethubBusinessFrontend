
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { ContactType } from '.';
import { BusinessContact, BusinessContactBuilder } from '../businessContact';


@Injectable({ providedIn: 'root' })
export class ContactTypeServiceCollection extends ServiceCollection<ContactType> implements IServiceCollection<ContactType> {

  constructor() {
    super(inject(API_Operation<ContactType>));
  }

  //#region CollectionMethods

  CollectionOfBusinessContact(contactType_id: number, businessContact: BusinessContact = BusinessContactBuilder.BuildSeekInstance()): Observable<BusinessContact[]> {
    return super.CollectionOf<BusinessContact>(new ContactType(contactType_id), businessContact);
  }

	//#endregion
}
