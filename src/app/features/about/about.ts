import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FinalCtaComponent } from '../../shared/final-cta/final-cta';
import { MetricsBandComponent } from '../../shared/metrics-band/metrics-band';

interface Differentiator { number: string; icon: string; title: string; description: string; }
interface Principle { number: string; icon: string; title: string; description: string; }

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, FinalCtaComponent, MetricsBandComponent],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {
  readonly differentiators: Differentiator[] = [
    { number: '01', icon: '/about/1.svg', title: 'Marketing Experience Beyond the Screen', description: 'We don’t just create campaigns, we understand the businesses behind them. With years of hands-on hospitality experience, we build strategies rooted in real customer behavior and business outcomes.' },
    { number: '02', icon: '/about/2.svg', title: 'Results-Driven Approach', description: 'Great marketing should create impact. From increasing revenue to growing audiences, every strategy we build is designed around measurable outcomes.' },
    { number: '03', icon: '/about/3.svg', title: 'Industry-Specific Expertise', description: 'Having worked with startups, boutique stays, resorts, and luxury hotels, we understand what it takes to position and impactively market.' },
    { number: '04', icon: '/about/4.svg', title: 'Marketing, Enhanced by AI', description: 'AI doesn’t replace creativity, it enhances it. We combine human expertise with AI-powered tools to create smarter, faster, and more effective marketing.' },
    { number: '05', icon: '/about/5.svg', title: 'Industry-Specific Expertise', description: 'Having worked with startups, boutique stays, resorts, and luxury hotels, we understand what it takes to position and impactively market.' },
    { number: '06', icon: '/about/6.svg', title: 'Full-Stack Brand Growth', description: 'From strategy and branding to websites, content, social media, and digital campaigns, we provide everything needed to grow your brand.' }
  ];

  readonly principles: Principle[] = [
    { number: '01', icon: '/about/1.svg', title: 'Hospitality DNA', description: 'Born from real hospitality experience, we understand the challenges, opportunities, and details that shape successful brands.' },
    { number: '02', icon: '/about/2.svg', title: 'Strategy First', description: 'Every brand starts with a clear direction. We build thoughtful strategies backed by research, insights, and business goals.' },
    { number: '03', icon: '/about/3.svg', title: 'Creative That Converts', description: 'We create compelling visuals, stories, and experiences designed to capture attention and inspire action.' },
    { number: '04', icon: '/about/4.svg', title: 'Performance Driven', description: 'Beyond likes and impressions, we focus on the numbers that matter: growth, revenue, engagement, and results.' },
    { number: '05', icon: '/about/5.svg', title: 'Digital Innovation', description: 'Blending marketing expertise with technology to create smarter solutions, seamless experiences, and stronger digital presence.' },
    { number: '06', icon: '/about/6.svg', title: 'Growth Partnerships', description: 'We work alongside our clients as an extension of their team, building relationships focused on long-term success.' }
  ];

  readonly team = [
    { name: 'Oscar Mwaura', role: 'Digital Marketer', image: '/about/oscar.webp' },
    { name: 'Tafari Mwangi', role: 'Lead Developer', image: '/about/alex.png' },
    { name: 'Jese Leos', role: 'Senior Front-end Developer', image: '' },
    { name: 'Leslie Livingston', role: 'Senior Front-end Developer', image: '' }
  ];
}
