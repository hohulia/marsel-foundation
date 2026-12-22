/**
 * Демо-фотографії з Unsplash (безкоштовна ліцензія Unsplash).
 * Це ІЛЮСТРАТИВНІ фото: тварини на них не є підопічними фонду.
 * Файли лежать у src/assets/photos/, Astro стискає їх під час збірки.
 *
 * Оригінали (https://images.unsplash.com/<id>):
 *   hero: 'photo-1769117087698-4f3d266082ec'
 *   rex: 'photo-1675701917791-debd2d61cc4a'
 *   tofi: 'photo-1498100152307-ce63fd6c5424'
 *   kittens: 'photo-1517331156700-3c241d2b4d83'
 *   shelter: 'photo-1583787317796-2bc56f8556e2'
 *   ryzhyk: 'photo-1560114928-40f1f1eb26a0'
 *   liza: 'photo-1587300003388-59208cc962cb'
 *   bublyk: 'photo-1604606363386-dd3f2357ad87'
 *   sira: 'photo-1596272875729-ed2ff7d6d9c5'
 *   snizhok: 'photo-1725409796872-8b41e8eca929'
 *   volunteer: 'photo-1552036354-d0ee14b417e0'
 */
import type { ImageMetadata } from 'astro';
import hero from '../assets/photos/hero.jpg';
import rex from '../assets/photos/rex.jpg';
import tofi from '../assets/photos/tofi.jpg';
import kittens from '../assets/photos/kittens.jpg';
import shelter from '../assets/photos/shelter.jpg';
import ryzhyk from '../assets/photos/ryzhyk.jpg';
import liza from '../assets/photos/liza.jpg';
import bublyk from '../assets/photos/bublyk.jpg';
import sira from '../assets/photos/sira.jpg';
import snizhok from '../assets/photos/snizhok.jpg';
import volunteer from '../assets/photos/volunteer.jpg';

export interface DemoPhoto {
  src: ImageMetadata;
  alt: string;
  author: string;
  /** профіль автора на Unsplash */
  authorUrl: string;
}

const u = (handle: string) =>
  `https://unsplash.com/@${handle}?utm_source=marsel_demo&utm_medium=referral`;

export const UNSPLASH_URL = 'https://unsplash.com/?utm_source=marsel_demo&utm_medium=referral';

export const photos = {
  hero: { src: hero, alt: 'Усміхнений рудий пес з червоним жетоном на нашийнику', author: 'Helena Lopes', authorUrl: u('helenalopesph') },
  rex: { src: rex, alt: 'Чорно-рудий пес дивиться крізь ґрати вольєра', author: '12photostory', authorUrl: u('12photography') },
  tofi: { src: tofi, alt: 'Чорно-білий пухнастий кіт на темному тлі', author: 'Paul Hanaoka', authorUrl: u('plhnk') },
  kittens: { src: kittens, alt: 'Четверо кошенят визирають з плетеного кошика в саду', author: 'Jari Hytönen', authorUrl: u('jarispics') },
  shelter: { src: shelter, alt: 'Чорний пес за сітчастим парканом', author: 'Margarita Kosior', authorUrl: u('margaritakosior') },
  ryzhyk: { src: ryzhyk, alt: 'Руде кошеня йде високою зеленою травою', author: 'Andriyko Podilnyk', authorUrl: u('andriyko') },
  liza: { src: liza, alt: 'Біло-руда собака з довгою шерстю радісно дивиться в камеру', author: 'Pauline Loroy', authorUrl: u('paulinel') },
  bublyk: { src: bublyk, alt: 'Щасливий рудий пес на повідку, людина гладить його по спині', author: 'Cierra Voelkl', authorUrl: u('therealredhead') },
  sira: { src: sira, alt: 'Сіра смугаста кішка спокійно лежить на руках у людини', author: 'Werzk Luuuuuuu', authorUrl: u('berzk') },
  snizhok: { src: snizhok, alt: 'Біле кошеня на огляді, його обережно тримають руки ветеринара', author: 'Judy Beth Morris', authorUrl: u('judy_beth_morris_idaho') },
  volunteer: { src: volunteer, alt: 'Біло-рудий пес обнюхує простягнуту руку волонтера', author: 'Simon Moog', authorUrl: u('simon_moog') },
} satisfies Record<string, DemoPhoto>;
