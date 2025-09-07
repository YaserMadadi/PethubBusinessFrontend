
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Business, BusinessServiceCollection } from '../../business';
import { BusinessContact, BusinessContactBuilder } from '../../businessContact';
import { BusinessContactEditUI } from '../../businessContact/edit/businessContact.edit'
import { BusinessContactDeleteUI } from '../../businessContact/delete/businessContact.delete'
import { ContactType, ContactTypeService } from '../../contactType';



@Component({
  selector: 'core-business-businessContact-detail',
  templateUrl: './business-businessContact.detail.html',
  styleUrls: ['./business-businessContact.detail.scss'],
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
export class Business_BusinessContact_DetailUI extends DetailUI<Business, BusinessContact> {

  constructor(private serviceCollection: BusinessServiceCollection = inject(BusinessServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessContact.bind(serviceCollection), inject(BusinessContactBuilder));
    this.currentInstance = new BusinessContact();
  }

  @Input()
  public set business(value: Business) {
    this.masterInstance = { ...value };
    //this.currentInstance.business = { ...value };
    this.sourceInstance.business = { ...value };
  }

  public contactTypeLinker: ForeignkeyLinker<ContactType> = new ForeignkeyLinker<ContactType>(inject(ContactTypeService), false);

}
