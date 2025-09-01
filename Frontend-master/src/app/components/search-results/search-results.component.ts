import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

// Define an interface for the job structure (optional but recommended)
interface Job {
  title: string;
  company: string;
  logo: string;
  rating?: number;
  reviews?: number;
  experience: string;
  location: string;
  stipend?: string;
  education?: string;
  description: string;
  skills: string[];
  postedAgo: string;
  workMode: 'Work from office' | 'Remote' | 'Hybrid';
  department: string;
}

@Component({
  selector: 'app-search-results',
  templateUrl: './search-results.component.html',
  styleUrls: ['./search-results.component.css']
})
export class SearchResultsComponent implements OnInit {
  skillQuery: string | null = null;
  locationQuery: string | null = null;
  experience: string | null = null;

  allSearchResults: Job[] = []; // Store all fetched results
  filteredResults: Job[] = []; // Store currently filtered results

  appliedFiltersCount: number = 0;

  filters = {
    experience: { expanded: true, min: 0, max: 30 }, // Experience range filter
    workMode: { expanded: true, options: [] as { label: string, value: string, count: number, selected: boolean }[] },
    department: { expanded: true, options: [] as { label: string, value: string, count: number, selected: boolean }[] },
    stipend: { expanded: true, min: null as number | null }, // Stipend filter (minimum)
    education: { expanded: true, level: '' } // Education filter
    // Add more filters here as needed (e.g., salary, education)
  };

  // Options for filters (will be populated from search results)
  workModeOptions: { label: string, value: string, count: number, selected: boolean }[] = [];
  departmentOptions: { label: string, value: string, count: number, selected: boolean }[] = [];


  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.skillQuery = params['skill'] || null;
      this.locationQuery = params['location'] || null;
      this.experience = params['experience'] || null;

      console.log('Search parameters received:', this.skillQuery, this.locationQuery, this.experience);

      // --- Mock Data (Replace with API call) ---
      this.allSearchResults = [
         {
          title: 'Software Engineer',
          company: 'Tech Solutions Inc.',
          logo: 'https://via.placeholder.com/50', // Replace with actual logo URL
          rating: 4.5,
          reviews: 1200,
          experience: '3-5',
          location: 'New York, NY',
          stipend: '80000', // Use number or parse string to number for filtering
          education: 'Bachelor\'s Degree',
          description: 'Exciting opportunity for a skilled software engineer...',
          skills: ['Java', 'Spring Boot', 'AWS', 'Agile'],
          postedAgo: '2 days ago',
          workMode: 'Remote',
          department: 'Engineering - Software'
        },
         {
          title: 'Frontend Developer',
          company: 'Creative Agency',
          logo: 'https://via.placeholder.com/50', // Replace with actual logo URL
          rating: 4.2,
          reviews: 850,
          experience: '1-3',
          location: 'Los Angeles, CA',
          stipend: '60000', // Use number or parse string to number for filtering
          education: 'Bachelor\'s Degree',
          description: 'Join our team to build amazing user interfaces...',
          skills: ['Angular', 'TypeScript', 'HTML', 'CSS'],
          postedAgo: '1 week ago',
          workMode: 'Hybrid',
          department: 'Engineering - Software'
        },
         {
          title: 'Backend Developer',
          company: 'Data Analytics Co.',
          logo: 'https://via.placeholder.com/50', // Replace with actual logo URL
          rating: 4.8,
          reviews: 2500,
          experience: '5+',
          location: 'Chicago, IL',
          stipend: '90000', // Use number or parse string to number for filtering
          education: 'Master\'s Degree',
          description: 'Senior backend engineer role in a fast-paced environment...',
          skills: ['Python', 'Django', 'SQL', 'REST APIs'],
          postedAgo: '3 days ago',
          workMode: 'Work from office',
          department: 'Engineering - Software'
        },
         {
          title: 'Data Scientist',
          company: 'AI Innovations',
          logo: 'https://via.placeholder.com/50', // Replace with actual logo URL
          rating: 4.6,
          reviews: 1500,
          experience: '3-5',
          location: 'New York, NY',
          stipend: '95000', // Use number or parse string to number for filtering
          education: 'Master\'s Degree',
          description: 'Work on cutting-edge AI projects...',
          skills: ['Python', 'R', 'Machine Learning', 'TensorFlow'],
          postedAgo: '4 days ago',
          workMode: 'Remote',
          department: 'Data Science'
        },
         {
          title: 'Marketing Specialist',
          company: 'Digital Growth Agency',
          logo: 'https://via.placeholder.com/50', // Replace with actual logo URL
          rating: 4.1,
          reviews: 700,
          experience: '1-3',
          location: 'Houston, TX',
          stipend: '50000', // Use number or parse string to number for filtering
          education: 'Bachelor\'s Degree',
          description: 'Exciting marketing role in a growing agency...',
          skills: ['Digital Marketing', 'SEO', 'SEM', 'Social Media'],
          postedAgo: '1 day ago',
          workMode: 'Work from office',
          department: 'Marketing & Communications'
        }
        // Add more mock results here
      ];
      // ----------------------------------------

      this.populateFilterOptions();
      this.applyFilters(); // Apply initial filters based on query params
    });
  }

  populateFilterOptions(): void {
    // Populate work mode options
    const workModeCounts = this.allSearchResults.reduce((acc, job) => {
      acc[job.workMode] = (acc[job.workMode] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    this.workModeOptions = Object.keys(workModeCounts).map(key => ({
      label: key,
      value: key,
      count: workModeCounts[key],
      selected: false // Initially none are selected
    }));
     this.filters.workMode.options = this.workModeOptions; // Update filters object

    // Populate department options
    const departmentCounts = this.allSearchResults.reduce((acc, job) => {
      acc[job.department] = (acc[job.department] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    this.departmentOptions = Object.keys(departmentCounts).map(key => ({
      label: key,
      value: key,
      count: departmentCounts[key],
      selected: false // Initially none are selected
    }));
     this.filters.department.options = this.departmentOptions;
  }


  toggleFilter(filterName: keyof SearchResultsComponent['filters']): void {
    this.filters[filterName].expanded = !this.filters[filterName].expanded;
  }

  applyFilters(): void {
    let results = [...this.allSearchResults]; // Start with all results

    // Apply Work Mode Filter
    const selectedWorkModes = this.workModeOptions.filter(option => option.selected).map(option => option.value);
    if (selectedWorkModes.length > 0) {
      results = results.filter(job => selectedWorkModes.includes(job.workMode));
    }

    // Apply Department Filter
    const selectedDepartments = this.departmentOptions.filter(option => option.selected).map(option => option.value);
    if (selectedDepartments.length > 0) {
      results = results.filter(job => selectedDepartments.includes(job.department));
    }

    // Apply Stipend Filter
    if (this.filters.stipend.min !== null) {
      results = results.filter(job => {
        // Assuming job.stipend is a string that can be converted to a number
        const stipend = parseInt(job.stipend || '0', 10);
        return stipend >= this.filters.stipend.min!;
      });
    }

    // Apply Education Filter
    if (this.filters.education.level.trim() !== '') {
      const searchTerm = this.filters.education.level.toLowerCase().trim();
      results = results.filter(job => job.education && job.education.toLowerCase().includes(searchTerm));
    }

    // TODO: Implement Experience Range Filter
    // const minExp = this.filters.experience.min;
    // const maxExp = this.filters.experience.max;
    // results = results.filter(job => {
    //   const jobExp = parseInt(job.experience); // You might need to parse experience string
    //   return jobExp >= minExp && jobExp <= maxExp;
    // });

    this.filteredResults = results;
    this.updateAppliedFiltersCount();
  }

   updateAppliedFiltersCount(): void {
    this.appliedFiltersCount = this.workModeOptions.filter(option => option.selected).length +
                               this.departmentOptions.filter(option => option.selected).length +
                               (this.filters.stipend.min !== null ? 1 : 0) +
                               (this.filters.education.level.trim() !== '' ? 1 : 0);
    // TODO: Include other filter counts
  }

  viewMoreDepartments(): void {
    // TODO: Implement logic to show more departments (e.g., in a modal)
    console.log('View More Departments clicked');
  }

  saveJob(job: Job): void {
    console.log('Saving job:', job);
    // TODO: Implement save job functionality
  }
} 