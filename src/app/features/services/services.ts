import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaqSectionComponent } from '../../shared/faq-section/faq-section';
import { FinalCtaComponent } from '../../shared/final-cta/final-cta';

interface ServiceItem { number: string; title: string; description: string; image: string; }
interface ProcessItem { number: string; title: string; description: string; icon: string; }

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink, FaqSectionComponent, FinalCtaComponent],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesComponent {
  readonly services: ServiceItem[] = [
    { number: '01', title: 'Performance Marketing', description: 'Turn every campaign into an opportunity for growth.', image: '/services/1.jpg' },
    { number: '02', title: 'Social Media Marketing', description: 'Build a brand people remember and engage with.', image: '/services/2.jpg' },
    { number: '03', title: 'Brand Strategy', description: 'Create a brand with clarity, purpose, and direction.', image: '/services/3.jpg' },
    { number: '04', title: 'Content Marketing', description: 'Create content that builds trust and drives action.', image: '/services/4.jpg' },
    { number: '05', title: 'SEO Strategy', description: 'Make your business easier to discover.', image: '/services/5.jpg' },
    { number: '06', title: 'Web Design & Development', description: 'Build digital experiences that convert.', image: '/services/6.jpg' }
  ];

  readonly process: ProcessItem[] = [
    { number: '01', title: 'Discover', description: 'We take time to understand your business, audience, challenges, competitors, and objectives.', icon: '/services/Icon1.svg' },
    { number: '02', title: 'Strategize', description: 'Using insights and data, we build a tailored marketing roadmap aligned with your goals.', icon: '/services/Icon2.svg' },
    { number: '03', title: 'Create', description: 'Our team develops compelling content, engaging campaigns, and digital experiences that bring your brand to life.', icon: '/services/Icon3.svg' },
    { number: '04', title: 'Launch', description: 'We execute with precision across the right platforms, ensuring every campaign reaches the right audience.', icon: '/services/Icon4.svg' }
  ];

}
