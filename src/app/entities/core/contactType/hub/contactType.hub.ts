

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { ContactType, ContactTypeService } from '..';
import { ContactTypeEditUI } from '../edit/contactType.edit'
import { ContactTypeDeleteUI } from '../delete/contactType.delete'
import { BusinessContact } from '../../businessContact';
import { BusinessContactEditUI } from '../../businessContact/edit/businessContact.edit';



@Component({
  selector: 'core-contactType-index',
  templateUrl: './contactType.hub.html',
  styleUrls: ['./contactType.hub.scss'],
  providers: [ContactTypeService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    ContactTypeEditUI,
    ContactTypeDeleteUI,
    BusinessContactEditUI,
  ]
})
export class ContactTypeHubUI extends HubUI<ContactType> implements IHubUI<ContactType> {

  constructor(public override service: ContactTypeService = inject(ContactTypeService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  کانال ارتباطی بیزینس', () => this.onAddBusinessContact()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('businessContactEditUI')
  public businessContactEditUI!: BusinessContactEditUI;

  onAddBusinessContact() {
    let businessContact = new BusinessContact();
    businessContact.contactType = this.currentInstance;
    this.businessContactEditUI.Show(businessContact);
  }


}
