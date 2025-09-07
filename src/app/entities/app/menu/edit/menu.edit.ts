

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Menu, MenuService } from '..';
import { MenuSection } from '../../menuSection';



@Component({
  selector: 'app-menu-edit',
  templateUrl: './menu.edit.html',
  styleUrls: ['./menu.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class MenuEditUI extends EditUI<Menu> {
    
  constructor(public override service: MenuService = inject(MenuService )) {
    super(service); 
    this.menuSectionLinker = new ForeignkeyLinker<MenuSection>(this.service.menuSectionService, true);
  }

  @Input() 
  set menuSectionLocked(value: boolean) {
    this.menuSectionLinker.locked = value;
  }

  public menuSectionLinker: ForeignkeyLinker<MenuSection>;

}
