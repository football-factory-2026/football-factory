import { generateArticle, generateSocialPost, getLatestPredictions } from "@/lib/data";
import { latestData } from "@/data";
import HomeClient from "./HomeClient";

export default function HomePage() {
  const report = latestData || getLatestPredictions();

  const content = report
    ? report.matches.slice(0, 2).map((match) => ({
        match_id: match.match_id,
        home_team: match.home_team,
        away_team: match.away_team,
        article: generateArticle(match),
        social: generateSocialPost(match),
      }))
    : [];

  return <HomeClient report={report} content={content} />;
}
