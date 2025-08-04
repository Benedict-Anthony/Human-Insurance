import { Component } from '@angular/core';
import { ButtonComponent } from '../shared/button/button.component';

@Component({
  selector: 'app-features',
  imports: [ButtonComponent],
  templateUrl: './features.component.html',
  styleUrl: './features.component.css',
})
export class FeaturesComponent {
  features = [
    {
      id: 1,
      title: 'Snappy Process',
      description:
        'Our application process can be completed in minutes, not hours. Don’t get stuck filling in tedious forms.',
      imagePath: 'images/icon-snappy-process.svg',
    },
    {
      id: 2,
      title: 'Affordable Prices',
      description:
        'We don’t want you worrying about high monthly costs. Our prices may be low, but we still offer the best coverage possible',
      imagePath: 'images/icon-people-first.svg',
    },
    {
      id: 3,
      title: 'People First',
      description:
        'People First Our plans aren’t full of conditions and clauses to prevent payouts. We make sure you’re covered when you need it.',
      imagePath: 'images/icon-affordable-prices.svg',
    },
  ];
}
