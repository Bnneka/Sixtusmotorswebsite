import './globals.css';
import Chatbot from './components/Chatbot';
import { metadataFor, siteUrl } from '../lib/site-metadata.mjs';

const homeMetadata = metadataFor('/');

export const metadata = {
  ...homeMetadata,
  metadataBase: siteUrl,
  title: {
    default: `${homeMetadata.title} | Sixtus Motors`,
    template: '%s | Sixtus Motors',
  },
  verification: { google: 'iR8-41O_ugvw_qgO9NwSVf6wRKSeJce_zDliYcyORc0' },
  icons: { icon: { url: '/sixtus-favicon.png', type: 'image/png', sizes: '96x96' } },
};

export default function Layout({children}){return <html lang="en"><body>{children}<Chatbot/></body></html>}
