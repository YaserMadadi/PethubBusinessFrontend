

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { MenuSection, MenuSectionService } from '..';
import { UserType } from '../../userType';



@Component({
  selector: 'app-menuSection-edit',
  templateUrl: './menuSection.edit.html',
  styleUrls: ['./menuSection.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class MenuSectionEditUI extends EditUI<MenuSection> {
    
  constructor(public override service: MenuSectionService = inject(MenuSectionService )) {
    super(service); 
    this.userTypeLinker = new ForeignkeyLinker<UserType>(this.service.userTypeService, true);
  }

  @Input() 
  set userTypeLocked(value: boolean) {
    this.userTypeLinker.locked = value;
  }

  public userTypeLinker: ForeignkeyLinker<UserType>;

}
