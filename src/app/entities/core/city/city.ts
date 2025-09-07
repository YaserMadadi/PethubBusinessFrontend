
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Province } from '../province';

import { Business } from '../business';
import { BusinessBranch } from '../businessBranch';



export class City extends BaseEntity implements IBaseEntity<City> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, City.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'city', 'شهر');

  //endregion

  //#region Fields

	public province?: Province = new Province();
	
	public title: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfBusiness: Business[] = [];
	
	public listOfBusinessBranch: BusinessBranch[] = [];

  //#endregion

  public static Validate(city: City) : boolean {
    let result = 
      Validator.Validate(city.province) &&
		Validator.Validate(city.title) &&
		Validator.Validate(city.descriptor);

    if(result === false)
      console.log('City is unvalid : ', city);

    return result;
  }
}
