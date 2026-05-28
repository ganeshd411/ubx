import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[PageHeadingsDirective]',
  standalone: true
})
export class PageHeadingsDirective implements OnInit{

constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    // Set initial state
    this.renderer.setStyle(this.el.nativeElement, '--progress', '0%');
    console.log('commig')
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const rect = this.el.nativeElement.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
console.log(rect)
    // Define the "Active Zone" (80% of screen to 20% of screen)
    const start = viewportHeight * 0.8;
    const end = viewportHeight * 0.2;

    // Calculate progress (0 to 100)
    let calc = ((start - rect.top) / (start - end)) * 100;
    const progress = Math.min(Math.max(calc, 0), 100);
 console.log(progress)
    // Apply the progress to the CSS Variable of THIS specific element
    this.renderer.setStyle(this.el.nativeElement, '--progress', `${progress}%`);
  }

}
