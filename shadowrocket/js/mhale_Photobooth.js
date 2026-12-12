/***********************************************
> Chunn • Locket Photobooth & AI Engine Client (Shadowrocket)
> Request/response phases share only the matching request's result and retry identity.
***********************************************/
var CHUNN_BASE_URL = "https://chunn-suite.hoortoo-nvt.workers.dev";
var CHUNN_AI_ENABLED = ("true" === "true");
var PB_STORE_PREFIX = "chunn_pb_v5_";

// Synchronous SHA-256: Shadowrocket does not guarantee WebCrypto availability.
function pbSha256(value) {
  var bytes = unescape(encodeURIComponent(value));
  var words = [], bitLength = bytes.length * 8;
  for (var i = 0; i < bytes.length; i++) words[i >> 2] = (words[i >> 2] || 0) | bytes.charCodeAt(i) << (24 - i % 4 * 8);
  words[bitLength >> 5] = (words[bitLength >> 5] || 0) | 0x80 << (24 - bitLength % 32);
  words[((bitLength + 64 >> 9) << 4) + 15] = bitLength;
  var h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  var k = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  function r(x,n) { return x >>> n | x << (32-n); }
  for (var offset = 0; offset < words.length; offset += 16) {
    var w = [], a=h[0],b=h[1],c=h[2],d=h[3],e=h[4],f=h[5],g=h[6],hh=h[7];
    for (var j=0;j<64;j++) {
      if (j<16) w[j]=words[offset+j] | 0;
      else { var x=w[j-15], y=w[j-2]; w[j]=((r(x,7)^r(x,18)^x>>>3)+w[j-16]+(r(y,17)^r(y,19)^y>>>10)+w[j-7]) | 0; }
      var t1=(hh+(r(e,6)^r(e,11)^r(e,25))+((e&f)^(~e&g))+k[j]+w[j]) | 0;
      var t2=((r(a,2)^r(a,13)^r(a,22))+((a&b)^(a&c)^(b&c))) | 0;
      hh=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;
    }
    h=[(h[0]+a)|0,(h[1]+b)|0,(h[2]+c)|0,(h[3]+d)|0,(h[4]+e)|0,(h[5]+f)|0,(h[6]+g)|0,(h[7]+hh)|0];
  }
  return h.map(function(n){return ('00000000'+(n>>>0).toString(16)).slice(-8);}).join('');
}

(function () {
  var finished = false, watchdog = null;
  function finish(value) { if (finished) return; finished = true; if (watchdog) clearTimeout(watchdog); $done(value); }
  var baseUrl = CHUNN_BASE_URL.replace(/\/+$/, "");
  if (!baseUrl || baseUrl.indexOf("__CHUNN_") === 0 || typeof $request === "undefined" || !$request) return finish({});
  function read(key) { try { return $persistentStore.read(key) || ""; } catch(e) { return ""; } }
  function write(key, value) { try { return $persistentStore.write(String(value), key); } catch(e) { return false; } }
  function json(key) { try { return JSON.parse(read(key)); } catch(e) { return null; } }
  var now = Date.now(), ttl = 90000, captureTtl = 600000;
  // Bounded index: expired and oldest request bodies are removed on each invocation.
  var indexKey = PB_STORE_PREFIX + 'index';
  function remember(key, lifetime) {
    var entries = json(indexKey); if (!Array.isArray(entries)) entries = [];
    entries = entries.filter(function(entry) {
      if (!entry || typeof entry.key !== 'string' || entry.key.indexOf(PB_STORE_PREFIX) !== 0) return false;
      if (entry.key === key) return false;
      if (entry.until <= now) { write(entry.key, ''); return false; }
      return true;
    });
    entries.push({key:key, until:now+lifetime});
    while(entries.length > 96) write(entries.shift().key, '');
    write(indexKey, JSON.stringify(entries));
  }
  // Remove the unscoped mailbox from old installations; never consume its contents.
  write('chunn_pb_last_v3', '');
  var rawBody = (typeof $request.body === 'string') ? $request.body : '';
  var responsePhase = typeof $response !== 'undefined' && $response;
  var latestRefKey = PB_STORE_PREFIX + 'latest';
  function output(body) { return {status:200,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'},body:body}; }
  if (responsePhase && !rawBody) {
    var latestKey = read(latestRefKey);
    var latestPending = latestKey ? json(latestKey) : null;
    if (latestPending && latestPending.body && !latestPending.consumed && now - latestPending.ts < ttl && now >= latestPending.ts) {
      latestPending.consumed = true;
      write(latestKey, JSON.stringify(latestPending));
      write(latestRefKey, '');
      return finish(output(latestPending.body));
    }
    return finish({});
  }
  if (!rawBody) return finish({});
  var parsed; try { parsed = JSON.parse(rawBody); } catch(e) { return finish({}); }
  var data = parsed && parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
  var filterId = String(data && (data.filter_id || data.filterId || data.uid || data.id || data.prompt) || '').trim();
  var prompt = String(data && data.prompt || '').trim();
  if (!/^(pb_|cmt_|trend_|frame_|khung_)/i.test(filterId) && !CHUNN_AI_ENABLED) return finish({});
  var headers = $request.headers || {}, auth = '';
  Object.keys(headers).some(function(key) { if (key.toLowerCase() === 'authorization') { auth = String(headers[key]); return true; } return false; });
  var isFreeFrame = /^(pb_|cmt_|trend_|frame_|khung_)/i.test(filterId);
  function notifyOnce(category, title, body, lifetime) {
    try {
      if (typeof $notification === 'undefined' || typeof $notification.post !== 'function') return;
      var noticeKey = PB_STORE_PREFIX + 'notice_' + pbSha256(auth + ':' + category);
      var last=Number(read(noticeKey)||0);
      if (last && now>=last && now-last<lifetime) return;
      $notification.post(title,'',body,{url:baseUrl+'/#vip'});
      write(noticeKey,String(now));remember(noticeKey,lifetime);
    } catch(e){}
  }
  function aiNotice(details, status, networkError) {
    if (isFreeFrame) return;
    var code=details && details.code || (status===504 || networkError ? 'AI_TIMEOUT' : 'AI_UNAVAILABLE');
    var title='AI tạm thời không khả dụng', message='Server AI tạm lỗi. Vui lòng thử lại sau.';
    if(code==='AI_CREDITS_REQUIRED'){
      title='Tài khoản chưa có hoặc đã hết lượt AI';
      message='Mở web, nhập username hoặc link kết bạn Locket để tra cứu và nạp lượt AI.';
    } else if(code==='AI_IDOL_DAILY_LIMIT'){
      title='Bạn đã hết lượt Idol hôm nay';message='Đã chạm giới hạn Idol'+(details.limit?' ('+details.limit+' lượt)':'')+'. Các mẫu AI khác vẫn dùng nếu còn lượt. Reset 00:00 giờ Việt Nam.';
    } else if(code==='AI_USER_DAILY_LIMIT'){
      title='Bạn đã hết lượt AI hôm nay';message='Đã chạm giới hạn AI'+(details.limit?' ('+details.limit+' lượt)':'')+'. Reset 00:00 giờ Việt Nam.';
    } else if(code==='AI_PROVIDER_QUOTA'){
      title='Server AI tạm hết hạn mức ngày';message='Nhà cung cấp AI báo hết quota. Vui lòng thử lại sau khi hạn mức được cấp lại.';
    } else if(code==='AI_TIMEOUT'){
      title='AI xử lý quá thời gian';message='Ảnh có thể vẫn đang được xử lý. Vui lòng đợi rồi thử lại; không cần nạp thêm lượt vì lỗi này.';
    } else if(status===401 || status===403){
      title='Cần đăng nhập lại Locket';message='Không xác thực được tài khoản. Mở lại Locket rồi thử lại.';
    } else if(status===409 || status===429){
      title='AI đang xử lý hoặc tạm bận';message='Vui lòng đợi một lát rồi thử lại.';
    }
    notifyOnce(code+':'+(details && details.resetAt || ''),title,message+'\nPhotobooth và Gacha vẫn chụp miễn phí.',60000);
  }
  var accountFilter = pbSha256(JSON.stringify([auth,filterId]));
  var fingerprint = pbSha256(JSON.stringify([auth,filterId,rawBody]));
  var key = PB_STORE_PREFIX + 'request_' + fingerprint;
  var captureKey = PB_STORE_PREFIX + 'capture_' + accountFilter;
  var pending = json(key);
  if (!pending || pending.fingerprint !== fingerprint || pending.accountFilter !== accountFilter || now-pending.ts >= ttl || now < pending.ts) pending = null;
  // A consumed response permits a new intentional shot even with identical photo bytes.
  if (!responsePhase && pending && pending.consumed) pending = null;
  function newId(label) { return pbSha256(JSON.stringify([label,accountFilter,Date.now(),Math.random(),Math.random()])); }
  if (!pending) {
    var capture = json(captureKey);
    if (!capture || now-capture.ts >= captureTtl || now<capture.ts || !capture.id || capture.complete) {
      var count = /^pb_khung([234])_/i.exec(filterId);
      capture = {id:newId('capture'),next:1,total:count?Number(count[1]):1,complete:false,ts:now};
      write(captureKey,JSON.stringify(capture)); remember(captureKey,captureTtl);
    }
    pending = {ts:now,fingerprint:fingerprint,accountFilter:accountFilter,requestId:'v1_'+Date.now()+'_'+newId('request'),captureId:capture.id,shotIndex:capture.next};
    if (write(key,JSON.stringify(pending)) === false) return finish({});
    remember(key,ttl);
  }
  if (responsePhase && pending.body) {
    pending.consumed = true; write(key,JSON.stringify(pending));
    if (read(latestRefKey) === key) write(latestRefKey, '');
    return finish(output(pending.body));
  }
  if (typeof $httpClient === 'undefined' || typeof $httpClient.post !== 'function') return finish({});
  var outHeaders = {'Content-Type':'application/json; charset=utf-8','X-Chunn-Request-Id':pending.requestId,'X-Chunn-Capture-Id':pending.captureId,'X-Chunn-Shot-Index':String(pending.shotIndex)};
  if (auth) outHeaders.Authorization=auth;
  if (filterId) outHeaders['X-Chunn-Filter-Id']=filterId;
  if (prompt) outHeaders['X-Chunn-Prompt']=prompt.slice(0,200);
  watchdog=setTimeout(function(){aiNotice(null,504,true);finish({});},50000);
  try {
    $httpClient.post({url:baseUrl+'/generateFilteredImage',headers:outHeaders,body:rawBody,timeout:45},function(error,response,result) {
      if (finished) return;
      var status=response?Number(response.status||response.statusCode||0):0;
      if (error || status!==200 || !result) {var failure=null;try{failure=JSON.parse(result);}catch(e){} aiNotice(failure,status,error);return finish({});}
      var body=typeof result==='string'?result:JSON.stringify(result), resultObj;
      try {resultObj=JSON.parse(body);} catch(e) {aiNotice(null,502,false);return finish({});}
      if (!resultObj || typeof resultObj!=='object' || Array.isArray(resultObj)) {aiNotice(null,502,false);return finish({});}
      if(resultObj.result && Number(resultObj.result.status)!==200 && resultObj.result.status!==undefined){aiNotice(resultObj.result.chunn_error||null,status,false);return finish(responsePhase?output(body):{});}
      // A later invocation for this fingerprint must not be overwritten by an old callback.
      var current=json(key);
      if (!current || current.requestId!==pending.requestId) return finish({});
      var state=json(captureKey);
      // The backend uses Locket's result envelope and chunn_total_shots field.
      var metadata=resultObj.result && typeof resultObj.result==='object' && !Array.isArray(resultObj.result) ? resultObj.result : resultObj;
      var totalShots=metadata.chunn_total_shots===undefined ? metadata.total_shots : metadata.chunn_total_shots;
      if (metadata.chunn_capture_id===pending.captureId && Number(metadata.chunn_shot_index)===pending.shotIndex &&
          typeof metadata.chunn_capture_complete==='boolean' && Number.isInteger(totalShots) && totalShots>=1 && totalShots<=4 &&
          state && state.id===pending.captureId && state.next===pending.shotIndex) {
        state.total=totalShots;
        state.complete=metadata.chunn_capture_complete;
        state.next=pending.shotIndex+1; state.ts=Date.now();
        write(captureKey,JSON.stringify(state)); remember(captureKey,captureTtl);
      }
      // Keep aliases and signed query strings intact, changing only the known result prefix.
      body=body.split(baseUrl+'/pb-result/').join('https://api.locketcamera.com/media/pb-result/');
      pending.body=body;pending.consumed=!!responsePhase;
      write(key,JSON.stringify(pending));remember(key,ttl);
      if (!responsePhase) write(latestRefKey, key);
      finish(responsePhase?output(body):{});
    });
  } catch(e) { aiNotice(null,0,true);finish({}); }
})();
