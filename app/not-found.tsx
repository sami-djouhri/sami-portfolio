import { schriftKlassen } from './fonts/schriften';

import { NotFoundInhalt } from './components/NotFoundInhalt';
import './globals.css';

export default function NotFound() {
  return (
    <html lang="de" className={`dark ${schriftKlassen}`}>
      <body>
        <title>404 · Sami Djouhri</title>
        <NotFoundInhalt mitSkipLink />
      </body>
    </html>
  );
}
