import { Component, Input } from '@angular/core';

export interface MetricItem {
  icon?: string;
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
    { icon: '/about/Timeline.svg', value: '5+ Years', label: 'Hands-On Marketing\nExperience' },
    { icon: '/about/Finance%20mode.svg', value: 'KES 36M+', label: 'Revenue Generated Through\nDigital Growth' },
    { icon: '/about/Remove%20red%20eye.svg', value: '2M+', label: 'Social Media Views Generated\nAcross Platforms' }
  ];
}
