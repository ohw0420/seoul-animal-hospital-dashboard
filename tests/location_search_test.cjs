const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let addresses=[],places=[],querySeen,placeQuery,fastTimeout=false,hang=false;
const services={Status:{OK:'OK',ZERO_RESULT:'ZERO_RESULT',ERROR:'ERROR'},
  Geocoder:class{addressSearch(query,callback){querySeen=query;if(!hang)callback(addresses,addresses===null?'ERROR':addresses.length?'OK':'ZERO_RESULT');}},
  Places:class{keywordSearch(query,callback){placeQuery=query;callback(places,places===null?'ERROR':places.length?'OK':'ZERO_RESULT');}},
};
const context={setTimeout:(fn,ms)=>setTimeout(fn,fastTimeout?0:ms),clearTimeout,kakao:{maps:{services}}};
context.window=context;
vm.createContext(context);vm.runInContext(fs.readFileSync('static/location_search.js','utf8'),context);
const search=context.HospitalLocationSearch.search;
(async()=>{
 addresses=[{address_name:'서울 중구 세종대로 110',y:'37.5665',x:'126.978'}];
 let result=await search(' 서울 중구 세종대로 110 ');
 assert.equal(querySeen,'서울 중구 세종대로 110');assert.equal(result.latitude,37.5665);assert.equal(result.longitude,126.978);
 addresses=[];places=[{address_name:'서울 노원구 광운로 20',y:'37.6194',x:'127.0598'}];
 result=await search('광운대학교');assert.equal(placeQuery,'서울 광운대학교');assert.equal(result.latitude,37.6194);
 places=[];await assert.rejects(()=>search('없는장소'),/찾지 못했습니다/);
 addresses=[{address_name:'부산 해운대구',y:'35.1',x:'129.1'}];await assert.rejects(()=>search('부산 해운대구'),/서울 지역/);
 addresses=null;await assert.rejects(()=>search('서울 중구'),/카카오 주소 검색에 실패/);
 await assert.rejects(()=>search('  '),/입력하세요/);
 addresses=[{address_name:'서울 중구',y:'bad',x:'126.98'}];await assert.rejects(()=>search('서울 중구'),/좌표/);
 fastTimeout=true;hang=true;await assert.rejects(()=>search('서울 중구'),/지연/);
 delete context.kakao;await assert.rejects(()=>search('서울 중구'),/불러오지 못했습니다/);
 console.log('PASS: address coordinates, place fallback, no results, outside Seoul, SDK failure, empty input, invalid coordinates, timeout, missing library');
})().catch(error=>{console.error(error);process.exitCode=1;});
