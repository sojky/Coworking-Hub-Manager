export class Office {
  name: string = '';
  numberOfDesks: number = 0;
  _id: string='';
}

export class ConferenceRoom {
  name: string = '';
  equipment: string = '';
  _id: string='';
}

export class Space {
  _id: string = '';
  name: string = '';
  city: string = '';
  address: string = '';
  description: string = '';
  companyName: string = '';
  managerId: string = '';
  pricePerHour: number = 0;
  penaltyLimit: number = 0;
  isActive: boolean = true;
  isApproved: boolean = false;
  likes: number = 0;
  dislikes: number = 0;
  images: string[] = [];
  openSpace: { numberOfDesks: number } = { numberOfDesks: 0 };
  offices: Office[] = [];
  conferenceRooms: ConferenceRoom[] = [];
  createdAt: Date = new Date();
}