import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-freelancer-profile-details',
  templateUrl: './freelancer-profile-details.component.html',
  styleUrls: ['./freelancer-profile-details.component.css']
})
export class FreelancerProfileDetailsComponent implements OnInit {

  // Profile Data Properties (Placeholders)
  name: string = 'Lilesh Mohane';
  location: string = 'Vidisha, MP';
  localTime: string = '2:58 PM local time';
  title: string = 'Web Development | Django, JavaScript, ActionScript, Data Science';
  overview: string = 'I\'m a developer with experience in building websites for small and medium sized businesses. Whether you\'re trying to win work, list your services or even create a whole online store - I can help! I\'m experienced in HTML and CSS 3,WordpPess and SEO I\'ll fully project manage your brief from start to finish Regular communication is really important to me, so let\'s keep in touch!';
  hourlyRate: number = 3.00;
  languages: { name: string; proficiency: string; }[] = [
    { name: 'English', proficiency: 'Basic' },
    { name: 'Hindi', proficiency: 'Conversational' }
  ];
  skills: string[] = ['JavaScript', 'Data Science', 'Web Development'];
  workHistory: any[] = []; // Placeholder for work history items
  education: { institution: string; degree: string; duration: string; }[] = [
    { institution: 'Samrat Ashok Technological Institute', degree: 'Bachelor of Technology (BTech)', duration: '2020-2024' }
  ];

  constructor() { }

  ngOnInit(): void {
    // In a real application, fetch actual freelancer data here
  }

  // Placeholder methods for editing/adding
  editProfilePicture(): void { console.log('Edit Profile Picture'); }
  editNameLocation(): void { console.log('Edit Name/Location'); }
  editTitle(): void { console.log('Edit Title'); }
  editOverview(): void { console.log('Edit Overview'); }
  editHourlyRate(): void { console.log('Edit Hourly Rate'); }
  addLanguage(): void { console.log('Add Language'); }
  editLanguage(index: number): void { console.log('Edit Language', index); }
  deleteLanguage(index: number): void { console.log('Delete Language', index); }
  addWorkHistory(): void { console.log('Add Work History'); }
  editWorkHistory(item: any): void { console.log('Edit Work History', item); }
  deleteWorkHistory(item: any): void { console.log('Delete Work History', item); }
  addEducation(): void { console.log('Add Education'); }
  editEducation(item: any): void { console.log('Edit Education', item); }
  deleteEducation(item: any): void { console.log('Delete Education', item); }

  submitProfile(): void {
    console.log('Submit Profile', { ...this });
    // Implement save logic here
  }
}
