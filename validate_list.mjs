// Format check for channels.json, the same rules as the app's OnlineList.validate (0.36).
// The box ignores a file that fails, so this check only warns early. Usage: node validate_list.mjs channels.json
import { readFileSync } from "node:fs";
const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const STRATEGIES = ["source_round_robin", "source_quotas_longest", "prefer_longest", "balanced_duration_bands"];
const REMOVED = ["oggy", "planet cosmo", "wizz explore", "wizzexplore", "kids learning tube", "alphablocks", "ancient egypt / archaeology"];
function check(text) {
  if (!text || !text.trim()) return "empty file";
  if (text.length > 200000) return "file too large";
  let root; try { root = JSON.parse(text); } catch { return "not valid JSON"; }
  const days = root.days; if (!days || typeof days !== "object") return 'no "days" section';
  for (const day of DAYS) {
    const d = days[day]; if (!d) return `${day} is missing`;
    if (!Array.isArray(d.channels)) return `${day} has no channels list`;
    let live = 0;
    for (const s of d.channels) {
      if (!s || typeof s !== "object") return `${day} has a source that is not an object`;
      if (!s.name) return `${day} has a source without a name`;
      if (!s.enabled || s.disposition === "drop_recommended") continue;
      if (REMOVED.some((r) => s.name.toLowerCase().includes(r))) return `${day} lists removed source "${s.name}"`;
      if (!String(s.channelId ?? "").startsWith("UC")) return `${day} "${s.name}" has no channel ID`;
      if (!s.verified) return `${day} "${s.name}" is not verified`;
      live++;
    }
    if (live === 0) return `${day} would have no sources`;
    if (!STRATEGIES.includes(d.selection_strategy ?? "balanced_duration_bands")) return `${day} has unknown selection_strategy`;
  }
  if (root.blocked_video_ids && (!Array.isArray(root.blocked_video_ids) || root.blocked_video_ids.some((x) => !x))) return "blocked_video_ids has an empty entry";
  return "ok";
}
const result = check(readFileSync(process.argv[2] ?? "channels.json", "utf8"));
console.log(result === "ok" ? "channels.json passes the format check" : `channels.json FAILS: ${result} (the box will keep its previous list)`);
process.exit(result === "ok" ? 0 : 1);
