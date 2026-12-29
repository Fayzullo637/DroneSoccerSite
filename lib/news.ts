import type { Translate } from "./i18n";

export interface NewsItem {
  year: number;
  date: string;
  title: string;
  text: string;
  link: string;
  linkLabel: string;
  image?: string;
  onHome?: boolean;
}

// Newest first. To add news, put it at the top and add its texts to locales/uz.json and locales/ru.json.
export const getNews = (t: Translate): NewsItem[] => [
  {
    year: 2026,
    date: t("November 2026"),
    title: t("Drone Soccer project in Nukus"),
    text: t("The youth technopark in Nukus announced admission to its “Drone Soccer” project."),
    link: "https://www.instagram.com/texnopark.nukus/reel/DfhwFbLNE3S/",
    linkLabel: t("Watch"),
  },
  {
    year: 2026,
    date: t("22–25 September 2026"),
    title: "ICT Week",
    text: t("Visitors of ICT Week Uzbekistan saw drone soccer."),
    link: "https://timesca.com/what-we-found-at-ict-week-uzbekistan-startups-robots-and-the-next-wave-of-digital-innovation/",
    linkLabel: t("Read"),
    onHome: true,
  },
  {
    year: 2026,
    date: t("17 August 2026"),
    title: "TechnoCamp",
    text: t("The drone soccer ball was demonstrated at the opening of TechnoCamp."),
    link: "https://www.instagram.com/muhandislik.assotsiatsiyasi/reel/DcJqde7NE2a/",
    linkLabel: t("Watch"),
    onHome: true,
  },
  {
    year: 2026,
    date: t("8 July 2026"),
    title: t("MY5 talk show"),
    text: t("Umid Atoyev talked about drone soccer in the studio of the “Gapiring” show on the MY5 TV channel."),
    link: "https://www.instagram.com/gapiring_my5/reel/Dah3nwGtD_8/",
    linkLabel: t("Watch"),
    onHome: true,
  },
  {
    year: 2026,
    date: t("30 April 2026"),
    title: t("1st place in Tashkent"),
    text: t("Our team won the drone soccer competition of the Shanghai Cooperation Organisation member states."),
    link: "https://www.instagram.com/stories/highlights/18072975833659519/",
    linkLabel: t("Watch"),
  },
  {
    year: 2026,
    date: t("28–30 April 2026"),
    title: t("“Kelajak muhandislari” festival"),
    text: t("Drone soccer matches were held at the engineering festival in Tashkent."),
    link: "https://gov.uz/oz/edu/news/view/159807",
    linkLabel: t("Read"),
  },
  {
    year: 2026,
    date: t("2 February 2026"),
    title: t("Our Telegram channel"),
    text: t("We opened a Telegram channel about the team and drone soccer."),
    link: "https://t.me/Dronesocceruzbekistan",
    linkLabel: t("Open"),
  },
  {
    year: 2025,
    date: t("15–18 November 2025"),
    title: t("FAI World Drone Soccer Championship"),
    text: t("In Shanghai our team reached the round of 16 in Class 20, where 28 teams took part, and played in the group stage of Class 40."),
    link: "https://www.youtube.com/watch?v=dAIhdSUbXBE&t=1780s",
    linkLabel: t("Watch"),
    image: "/hero/hero-2.jpg",
  },
  {
    year: 2025,
    date: t("25–28 September 2025"),
    title: "FIDA World Cup",
    text: t("In Jeonju, South Korea, our team finished in the TOP-8 in Class 40: quarter-final among 14 national teams."),
    link: "https://dronesoccer.org/worldcup/teams/uzbekistan",
    linkLabel: t("Read"),
    image: "/hero/hero-6.jpg",
  },
];
