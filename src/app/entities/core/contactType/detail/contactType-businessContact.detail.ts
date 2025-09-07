
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { ContactType, ContactTypeServiceCollection } from '../../contactType';
import { BusinessContact, BusinessContactBuilder } from '../../businessContact';
import { BusinessContactEditUI } from '../../businessContact/edit/businessContact.edit'
import { BusinessContactDeleteUI } from '../../businessContact/delete/businessContact.delete'
import { Business, BusinessService } from '../../business';



@Component({
  selector: 'core-contactType-businessContact-detail',
  templateUrl: './contactType-businessContact.detail.html',
  styleUrls: ['./contactType-businessContact.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    BusinessContactEditUI,        
    BusinessContactDeleteUI,
  ]
}) 
export class ContactType_BusinessContact_DetailUI extends DetailUI<ContactType, BusinessContact> {

  constructor(private serviceCollection: ContactTypeServiceCollection = inject(ContactTypeServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessContact.bind(serviceCollection), inject(BusinessContactBuilder));
    this.currentInstance = new BusinessContact();
  }

  @Input()
  public set contactType(value: ContactType) {
    this.masterInstance = { ...value };
    //this.currentInstance.contactType = { ...value };
    this.sourceInstance.contactType = { ...value };
  }

  public businessLinker: ForeignkeyLinker<Business> = new ForeignkeyLinker<Business>(inject(BusinessService), true);

}
