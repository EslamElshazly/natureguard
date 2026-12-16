// Authors and licences of the photos that come from Wikimedia Commons and Flickr.
export type PhotoCredit = { subject: string; author: string; license: string; licenseUrl: string; source: string };

const by = (version: string) => ({ license: `CC BY ${version}`, licenseUrl: `https://creativecommons.org/licenses/by/${version}/` });
const bySa = (version: string) => ({ license: `CC BY-SA ${version}`, licenseUrl: `https://creativecommons.org/licenses/by-sa/${version}/` });
const cc0 = { license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;

export const photoCredits: PhotoCredit[] = [
  { subject: "Nasuh Mahruki", author: "Levent", ...bySa("3.0"), source: commons("Nasuh_Mahruki.jpg") },
  { subject: "Uğur Uluocak", author: "Ahmetcoxall", license: "Public domain", licenseUrl: commons("UgurUluocak.jpg"), source: commons("UgurUluocak.jpg") },
  { subject: "Mustafa Tekin", author: "Mountainnes", ...bySa("4.0"), source: commons("MustafaTEKİN.jpg") },
  { subject: "Abant Lake", author: "onur bahcivancilar", ...bySa("2.0"), source: "https://www.flickr.com/photos/63486710@N06/10378135936" },
  { subject: "Göksu river, Ağva", author: "Cemallamec", ...bySa("4.0"), source: "https://commons.wikimedia.org/w/index.php?curid=56333539" },
  { subject: "Camp in the Aladağlar", author: "Uefeyik", ...bySa("4.0"), source: commons("Aladağların_zirvesinden_Samanyolu.jpg") },
  { subject: "Ballıkayalar Nature Park", author: "Twenty Percentt", ...bySa("4.0"), source: "https://commons.wikimedia.org/w/index.php?curid=106182702" },
  { subject: "Belgrad Forest (two photos)", author: "Mostafameraji", ...bySa("4.0"), source: commons("Belgrad_Forest_(5).jpg") },
  { subject: "Büyükada shore", author: "Harold Litwiler, Poppy", ...by("2.0"), source: "https://www.flickr.com/photos/116337886@N07/14526244454" },
  { subject: "Cappadocia valley", author: "AlphaTangoBravo / Adam Baker", ...by("2.0"), source: "https://www.flickr.com/photos/44124479650@N01/5150789187" },
  { subject: "Hikers near Kaş", author: "İlginince", ...cc0, source: commons("Likya_Yürüyüşü.jpg") },
  { subject: "Kilyos coast", author: "Ozan Kilic", ...by("2.0"), source: commons("Kilyos_Dalia_beach.jpg") },
  { subject: "Lycian Way above Ölüdeniz", author: "rheins", ...by("3.0"), source: commons("The_Lycian_Way_-_2014.10_-_panoramio.jpg") },
  { subject: "Polonezköy village", author: "Hamdigumus", ...cc0, source: commons("Polonezköy_2015-1.jpg") },
  { subject: "Şile harbour", author: "Zach1055", ...bySa("4.0"), source: commons("Şile_boardwalk_&_Black_Sea_coast_June_2025.jpg") },
  { subject: "Snow on Uludağ", author: "روتانا", ...bySa("4.0"), source: "https://commons.wikimedia.org/wiki/Special:Redirect/page/203431904" },
  { subject: "Camp at Yedigöller", author: "Gözgü", ...bySa("4.0"), source: commons("Yedigöllerde_kamp.jpg") },
];
