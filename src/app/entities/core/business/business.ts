
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { BusinessOwnerProfile } from '../businessOwnerProfile';
import { City } from '../city';
import { Industry } from '../industry';

import { Advertisement } from '../advertisement';
import { BusinessActiveTime } from '../businessActiveTime';
import { BusinessBranch } from '../businessBranch';
import { BusinessContact } from '../businessContact';
import { BusinessImage } from '../businessImage';
import { BusinessKeyword } from '../businessKeyword';
import { BusinessReview } from '../businessReview';
import { BusinessView } from '../businessView';
import { DailyViewReport } from '../dailyViewReport';
import { Testimonial } from '../testimonial';



export class Business extends BaseEntity implements IBaseEntity<Business> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Business.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'business', 'بیزینس');

  //endregion

  //#region Fields

	public title: string = '';
	
	public businessOwnerProfile?: BusinessOwnerProfile = new BusinessOwnerProfile();
	
	public industry?: Industry = new Industry();
	
	public city?: City = new City();
	
	public address: string = '';
	
	public googleMap: string = '';
	
	public postalCode: string = '';
	
	public webSite: string = '';
	
	public phoneNumber: string = '';
	
	public rateCount: number = 0;
	
	public rateValue: number = 0;
	
	public keyWordCount: number = 0;
	
	public branchCount: number = 0;

	//#endregion
    
  //#region Collection Properties

  public listOfAdvertisement: Advertisement[] = [];
	
	public listOfBusinessActiveTime: BusinessActiveTime[] = [];
	
	public listOfBusinessBranch: BusinessBranch[] = [];
	
	public listOfBusinessContact: BusinessContact[] = [];
	
	public listOfBusinessImage: BusinessImage[] = [];
	
	public listOfBusinessKeyword: BusinessKeyword[] = [];
	
	public listOfBusinessReview: BusinessReview[] = [];
	
	public listOfBusinessView: BusinessView[] = [];
	
	public listOfDailyViewReport: DailyViewReport[] = [];
	
	public listOfTestimonial: Testimonial[] = [];

  //#endregion

  public static Validate(business: Business) : boolean {
    let result = 
      Validator.Validate(business.title) &&
		Validator.Validate(business.businessOwnerProfile) &&
		Validator.Validate(business.industry) &&
		Validator.Validate(business.city) &&
		Validator.Validate(business.address) &&
		Validator.Validate(business.googleMap) &&
		Validator.Validate(business.postalCode) &&
		Validator.Validate(business.webSite) &&
		Validator.Validate(business.phoneNumber) &&
		Validator.Validate(business.descriptor);

    if(result === false)
      console.log('Business is unvalid : ', business);

    return result;
  }
}
