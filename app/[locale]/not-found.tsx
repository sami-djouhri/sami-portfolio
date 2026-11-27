import { schriftKlassen } from '../fonts/schriften';

import { NotFoundInhalt } from '../components/NotFoundInhalt';

export default function LocaleNotFound() {
  return (
    <html lang="de" className={`dark ${schriftKlassen}`}>
      <body>
        <NotFoundInhalt />
      </body>
    </html>
  );
}
