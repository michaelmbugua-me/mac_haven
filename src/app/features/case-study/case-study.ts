import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FinalCtaComponent } from '../../shared/final-cta/final-cta';
import { MetricItem, MetricsBandComponent } from '../../shared/metrics-band/metrics-band';

interface CaseStudy { title: string; client: string; image: string; challenge: string; services: string[]; results: string[]; }

@Component({
  selector: 'app-case-study',
  standalone: true,
  imports: [RouterLink, FinalCtaComponent, MetricsBandComponent],
  templateUrl: './case-study.html',
  styleUrl: './case-study.css'
})
export class CaseStudyComponent {
  readonly metrics: MetricItem[] = [
    { value: '5+ Years', label: 'Hands-On Marketing\nExperience' },
    { value: 'KES 36M+', label: 'Revenue Generated Through\nDigital Growth' },
    { value: '2M+', label: 'Social Media Views\nGenerated Across Platforms' },
    { value: '5+', label: 'Brands Transformed' }
  ];

  readonly cases: CaseStudy[] = [
    {
      title: 'Scaling a City Hotel Into a Market Leader', client: 'Hotel Sapphire', image: '/home/home_hero.webp',
      challenge: 'Hotel Sapphire had strong potential but needed a stronger digital strategy to unlock growth and position itself as Mombasa’s leading city hotel.',
      services: ['Performance Marketing', 'Social Media Strategy', 'Influencer Campaigns', 'Content Production', 'OTA Optimization'],
      results: ['Revenue grew from KES 1.5M → KES 4M', '1M+ TikTok Views', 'Strongest online performance in the hotel’s history', 'Increased conference bookings']
    },
    {
      title: 'Reviving a Legacy Hospitality Brand', client: 'Mombasa Continental Resort', image: '/campus-life/hero.webp',
      challenge: 'Mombasa Continental Resort had lost much of its online visibility, with many potential guests believing the property had closed. Limited digital activity, inactive OTAs, and an outdated brand perception were affecting bookings and revenue.',
      services: ['Digital Marketing Strategy', 'Social Media Management', 'Performance Marketing', 'OTA Optimization', 'Content Creation', 'Brand Repositioning'],
      results: ['Increased online revenue from KES 300K to KES 1M+ per month', 'Low-season online sales stabilized at KES 700K+ per month', 'Revived the hotel’s online presence and brand perception', 'Re-established visibility across major OTA platforms']
    },
    {
      title: 'Elevating a Boutique Luxury Experience', client: 'Kongoni House', image: '/about/hero.webp',
      challenge: 'Kongoni House needed a refined digital presence that reflected its unique luxury offering while increasing brand awareness and attracting high-value guests in a competitive hospitality market.',
      services: ['Social Media Management', 'Content Strategy', 'Brand Storytelling', 'Creative Content Production', 'Digital Brand Positioning', 'Performance Marketing'],
      results: ['Established a premium and consistent digital brand identity', 'Increased engagement and visibility across social media platforms', 'Produced high-quality visual content that elevated the property’s online presence', 'Strengthened brand recognition among luxury travel audiences']
    }
  ];
}
