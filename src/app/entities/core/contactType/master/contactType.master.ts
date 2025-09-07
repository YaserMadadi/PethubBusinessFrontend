import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { ContactType, ContactTypeService } from '..';
import { ContactType_BusinessContact_DetailUI } from '../detail/contactType-businessContact.detail';



@Component({
  selector: 'core-contactType-master',
  templateUrl: './contactType.master.html',
  styleUrls: ['./contactType.master.scss'],
  providers: [
    ContactTypeService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //ContactTypeEditUI,        
    //ContactTypeDeleteUI,
    ContactType_BusinessContact_DetailUI
  ]
})
export class ContactTypeMasterUI extends MasterUI<ContactType> implements IMasterUI<ContactType> {

  constructor() {
    super(inject(ContactTypeService))
  }


}
