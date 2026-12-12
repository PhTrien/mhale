/*
 * Chunn • SoundCloud Go+ Unlock
 * Endpoint: https://api-mobile.soundcloud.com/configuration/ios
 */

(function () {
  var body = ($response && $response.body) || null;
  var obj;
  try {
    obj = JSON.parse(body);
  } catch (e) {
    obj = null;
  }

  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    $done({});
    return;
  }

  obj.plan = {
    vendor: "apple",
    id: "high_tier",
    manageable: true,
    plan_upsells: [],
    plan_id: "go-plus",
    upsells: [],
    plan_name: "SoundCloud Go+"
  };

  obj.features = [
    { name: "offline_sync", enabled: true, plans: ["mid_tier", "high_tier"] },
    { name: "no_ads", enabled: true, plans: ["mid_tier", "high_tier"] },
    { name: "no_audio_ads", enabled: true, plans: ["mid_tier", "high_tier"] },
    { name: "high_quality_audio", enabled: true, plans: ["high_tier"] },
    { name: "hq_audio", enabled: true, plans: ["high_tier"] },
    { name: "unlimited_tracks", enabled: true, plans: ["high_tier"] }
  ];

  var out = { body: JSON.stringify(obj) };
  try {
    if (typeof $response !== "undefined" && $response && $response.headers) {
      var h = Object.assign({}, $response.headers);
      h["Cache-Control"] = "no-store, no-cache, must-revalidate";
      h["Pragma"] = "no-cache";
      delete h["ETag"];
      delete h["etag"];
      out.headers = h;
    }
  } catch (e) {}
  $done(out);
})();
