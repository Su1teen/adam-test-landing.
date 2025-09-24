/// <reference types="vite/client" />

// Spline viewer component declaration
declare namespace JSX {
  interface IntrinsicElements {
    'spline-viewer': {
      url: string;
      style?: React.CSSProperties;
      [key: string]: any;
    };
  }
}
