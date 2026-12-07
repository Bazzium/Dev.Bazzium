import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlSerializer } from '@angular/router';
import { routes } from './app.routes';
import { NormalizedUrlSerializer } from './normalized-url-serializer';

describe('Canonical page URLs', () => {
  const serializer = new NormalizedUrlSerializer();

  it('preserves query values, repeated keys, fragments and the root URL', () => {
    for (const url of ['/', '/#main-content', '/portfolio/?x=a%2Fb&x=2#main-content']) {
      expect(serializer.serialize(serializer.parse(url))).toBe(url);
    }
    expect(serializer.serialize(serializer.parse('/portfolio?x=a%2Fb&x=2#main-content')))
      .toBe('/portfolio/?x=a%2Fb&x=2#main-content');
  });

  it('recognizes both page URL forms and keeps router URLs canonical', async () => {
    TestBed.configureTestingModule({ providers: [
      provideRouter(routes),
      { provide: UrlSerializer, useClass: NormalizedUrlSerializer },
    ] });
    const router = TestBed.inject(Router);
    for (const path of ['/usluge', '/portfolio', '/saradnja', '/kontakt']) {
      for (const suffix of ['', '/']) {
        await router.navigateByUrl('/');
        expect(await router.navigateByUrl(path + suffix)).toBeTrue();
        expect(router.url).toBe(path + '/');
        expect(router.routerState.snapshot.root.firstChild?.routeConfig?.path).not.toBe('**');
      }
    }
  });
});
