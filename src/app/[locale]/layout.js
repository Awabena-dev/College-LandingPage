import {NextIntlClientProvider} from 'next-intl';
import {notFound} from 'next/navigation';
import './globals.css';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import { Poppins } from 'next/font/google'
import Navbar from '../Components/Main/Navbar';


const poppins = Poppins({
  weight: ['100' , '200' ,'300' , '400' , '500' ,'600' ,'700' ,'800' ,'900'],
  subsets: ['latin'],
})

export const metadata = {
  title: 'My Website',
  description: 'Using next-intl'
};

export default async function  RootLayout({children, params}) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)){
    notFound()
  }


  return (
    <html lang={locale}>
      <body className={`${poppins.className}`} dir={locale === "en" ? "ltr" : "rtl"}>
        <NextIntlClientProvider>
          <Navbar />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
