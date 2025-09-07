
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Entity, EntityServiceCollection } from '../../entity';
import { QuickAddMenuItem, QuickAddMenuItemBuilder } from '../../quickAddMenuItem';
import { QuickAddMenuItemEditUI } from '../../quickAddMenuItem/edit/quickAddMenuItem.edit'
import { QuickAddMenuItemDeleteUI } from '../../quickAddMenuItem/delete/quickAddMenuItem.delete'



@Component({
  selector: 'infra-entity-quickAddMenuItem-detail',
  templateUrl: './entity-quickAddMenuItem.detail.html',
  styleUrls: ['./entity-quickAddMenuItem.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    QuickAddMenuItemEditUI,        
    QuickAddMenuItemDeleteUI,
  ]
}) 
export class Entity_QuickAddMenuItem_DetailUI extends DetailUI<Entity, QuickAddMenuItem> {

  constructor(private serviceCollection: EntityServiceCollection = inject(EntityServiceCollection)) {
    super(serviceCollection.CollectionOfQuickAddMenuItem.bind(serviceCollection), inject(QuickAddMenuItemBuilder));
    this.currentInstance = new QuickAddMenuItem();
  }

  @Input()
  public set entity(value: Entity) {
    this.masterInstance = { ...value };
    //this.currentInstance.entity = { ...value };
    this.sourceInstance.entity = { ...value };
  }

  

}
