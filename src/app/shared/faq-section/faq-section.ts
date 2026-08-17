import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-faq-section',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './faq-section.html',
  styleUrl: './faq-section.css'
})
export class FaqSectionComponent {
  readonly faqs = [
    'How can digital marketing help my business?',
    'How can digital marketing help improve my website’s visibility?',
    'How long does it take to see results from digital marketing efforts?',
    'How do you measure the success of digital marketing campaigns?'
  ];
}
