import axios from "axios";
const today = new Date().toLocaleDateString("en-CA", {
  timeZone: "Asia/Ho_Chi_Minh",
});
export const getMatches = async () => {
  try {
    const res = await axios.get("https://v3.football.api-sports.io/fixtures", {
      params: {
        live: "all",
      },
      headers: {
        "x-apisports-key": "ac6d486069e4578b17dc0c334787895c",
      },
    });

    return res.data.response.slice(0, 10).map((m) => ({
      id: m.fixture.id,
      homeLogo: m.teams.home.logo,
      home: m.teams.home.name,
      away: m.teams.away.name,
      awayLogo: m.teams.away.logo,
      score: `${m.goals.home ?? 0} - ${m.goals.away ?? 0}`,
      time: m.fixture.status.short,
    }));
  } catch (err) {
    console.error(err);
    return [];
  }
};
