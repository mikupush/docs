import React from 'react';
import { ThemedComponent } from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type ScreenshotProps = {
  name: string;
  alt: string;
  width: number;
  height: number;
};

export default function Screenshot({ name, alt, width, height }: ScreenshotProps) {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  const directory = useBaseUrl(`/img/client/${currentLocale}/`);

  return (
    <p>
      <ThemedComponent>
        {({ theme, className }) => {
          const src = `${directory}${theme === 'dark' ? 'dark/' : ''}${name}.png`;
          return (
            <a className={className} href={src} target="_blank" rel="noopener noreferrer">
              <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                style={{ maxWidth: '100%', height: 'auto' }}
                loading="lazy"
                decoding="async"
              />
            </a>
          );
        }}
      </ThemedComponent>
    </p>
  );
}
