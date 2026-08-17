import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ServiceItem {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  readonly services: ServiceItem[] = [
    { icon: '/home/1.svg', title: 'Performance Marketing', description: 'We use AI-powered analytics and automation to continuously optimize campaigns, improve targeting, and maximize return on investment.' },
    { icon: '/home/2.svg', title: 'SEO Strategy', description: 'Be found when your customers are searching. Our SEO strategies improve your websites visibility, increase organic traffic, and help your business rank higher for the keywords that matter most.' },
    { icon: '/home/3.svg', title: 'Social Media Marketing', description: 'We create engaging content, manage your online presence, and run campaigns that grow your audience, increase engagement, and generate real business results.' },
    { icon: '/home/4.svg', title: 'Content Marketing', description: 'We combine human creativity with AI-assisted workflows to produce high-quality content faster, while maintaining quality, authenticity, and brand consistency.' },
    { icon: '/home/5.svg', title: 'Brand Strategy', description: 'Strong brands don’t happen by chance. We help define your brands identity, positioning, messaging, and visual direction to create a consistent experience that builds trust and sets you apart.' },
    { icon: '/home/6.svg', title: 'Web Design & Development', description: 'Your website should be your hardest-working sales tool. We build fast, responsive, and conversion-focused websites that turn visitors into customers.' }
  ];

  readonly faqs = [
    'How can digital marketing help my business?',
    'How can digital marketing help improve my website’s visibility?',
    'How long does it take to see results from digital marketing efforts?',
    'How do you measure the success of digital marketing campaigns?'
  ];

  readonly insights = [
    { color: 'blue', title: 'How a Digital Marketing Agency Can Boost Your Business', description: 'We are the top digital marketing agency for growing brands.' },
    { color: 'orange', title: 'The Latest Trends and Strategies with a Digital Marketing Agency', description: 'Working with this digital marketing agency has been a true partnership.' },
    { color: 'purple', title: 'Maximizing ROI with the Expertise of a Digital Marketing Agency', description: 'What sets this digital marketing agency apart is their commitment to transparency.' }
  ];
}
