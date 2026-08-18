import { Component, Input } from '@angular/core';

export interface MetricItem {
  value: string;
  label: string;
}

@Component({
  selector: 'app-metrics-band',
  standalone: true,
  templateUrl: './metrics-band.html',
  styleUrl: './metrics-band.css'
})
export class MetricsBandComponent {
  @Input() items: MetricItem[] = [
    { value: '5+ Years', label: 'Hands-On Marketing\nExperience' },
    { value: 'KES 36M+', label: 'Revenue Generated Through\nDigital Growth' },
    { value: '2M+', label: 'Social Media Views Generated\nAcross Platforms' }
  ];
}
