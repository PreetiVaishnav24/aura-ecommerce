import { trigger, transition, style, animate, query, group, stagger } from '@angular/animations';

export const routeFade = trigger('routeFade', [
  transition('* <=> *', [
    style({ opacity: 0, transform: 'translateY(12px) scale(.99)' }),
    animate('420ms cubic-bezier(.2,.8,.2,1)', style({ opacity: 1, transform: 'none' }))
  ])
]);

export const listStagger = trigger('listStagger', [
  transition('* => *', [
    query(':enter', [
      style({ opacity: 0, transform: 'translateY(20px) scale(.96)' }),
      stagger(70, animate('420ms cubic-bezier(.2,.8,.2,1)',
        style({ opacity: 1, transform: 'none' })))
    ], { optional: true })
  ])
]);

export const fadeSlide = trigger('fadeSlide', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateX(-10px)' }),
    animate('300ms ease-out', style({ opacity: 1, transform: 'none' }))
  ]),
  transition(':leave', [
    group([
      animate('260ms ease-in', style({ opacity: 0, transform: 'translateX(30px)', height: 0, padding: 0, margin: 0 }))
    ])
  ])
]);

export const countPulse = trigger('countPulse', [
  transition('* => *', [
    style({ transform: 'scale(1.4)', color: '#9333ea' }),
    animate('300ms ease-out', style({ transform: 'scale(1)', color: '*' }))
  ])
]);
