

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { BusinessContact, BusinessContactService } from '..';
import { Business } from '../../business';
import { ContactType } from '../../contactType';



@Component({
  selector: 'core-businessContact-edit',
  templateUrl: './businessContact.edit.html',
  styleUrls: ['./businessContact.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class BusinessContactEditUI extends EditUI<BusinessContact> {
    
  constructor(public override service: BusinessContactService = inject(BusinessContactService )) {
    super(service); 
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);
		this.contactTypeLinker = new ForeignkeyLinker<ContactType>(this.service.contactTypeService, false);
  }

  @Input() 
  set businessLocked(value: boolean) {
    this.businessLinker.locked = value;
  }

	@Input() 
  set contactTypeLocked(value: boolean) {
    this.contactTypeLinker.locked = value;
  }

  public businessLinker: ForeignkeyLinker<Business>;

	public contactTypeLinker: ForeignkeyLinker<ContactType>;

}
