import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ServiceItem { number: string; title: string; description: string; image: string; }
interface ProcessItem { number: string; title: string; description: string; icon: string; }

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesComponent {
  readonly services: ServiceItem[] = [
    { number: '01', title: 'Performance Marketing', description: 'Turn every campaign into an opportunity for growth.', image: '/home/internet.webp' },
    { number: '02', title: 'Social Media Marketing', description: 'Build a brand people remember and engage with.', image: '/campus-life/culture_one.webp' },
    { number: '03', title: 'Brand Strategy', description: 'Create a brand with clarity, purpose, and direction.', image: '/about/hero.webp' },
    { number: '04', title: 'Content Marketing', description: 'Create content that builds trust and drives action.', image: '/academics/library.jpg' },
    { number: '05', title: 'SEO Strategy', description: 'Make your business easier to discover.', image: '/research/research_lens.webp' },
    { number: '06', title: 'Web Design & Development', description: 'Build digital experiences that convert.', image: '/home/home_bottom_hero.webp' }
  ];

  readonly process: ProcessItem[] = [
    { number: '01', title: 'Discover', description: 'We take time to understand your business, audience, challenges, competitors, and objectives.', icon: '♧' },
    { number: '02', title: 'Strategize', description: 'Using insights and data, we build a tailored marketing roadmap aligned with your goals.', icon: '⌘' },
    { number: '03', title: 'Create', description: 'Our team develops compelling content, engaging campaigns, and digital experiences that bring your brand to life.', icon: '▣' },
    { number: '04', title: 'Launch', description: 'We execute with precision across the right platforms, ensuring every campaign reaches the right audience.', icon: '▱' }
  ];

  readonly faqs = [
    'Why is digital marketing important for my business?',
    'How can digital marketing help improve my website’s visibility?',
    'How long does it take to see results from digital marketing efforts?',
    'How do you measure the success of digital marketing campaigns?'
  ];
}
