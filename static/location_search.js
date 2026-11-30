/* 주소/장소 좌표는 카카오 SDK, 병원 거리와 반경 검색은 Python 팀원 클래스가 처리합니다. */
(() => {
  'use strict';
  async function search(query) {
    query=String(query||'').trim();
    if(!query)throw new Error('검색할 주소나 장소명을 입력하세요.');
    const services=window.kakao?.maps?.services;
    if(!services)throw new Error('카카오 주소 검색을 불러오지 못했습니다. 새로고침 후 다시 시도하세요.');
    const request=(start)=>new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>reject(new Error('주소 검색 응답이 지연됩니다. 잠시 후 다시 시도하세요.')),10000);
      try {
        start((results,status)=>{
          clearTimeout(timer);
          if(status===services.Status.OK)resolve(results);
          else if(status===services.Status.ZERO_RESULT)resolve([]);
          else reject(new Error('카카오 주소 검색에 실패했습니다. 앱 설정과 연결 상태를 확인하세요.'));
        });
      } catch(error){clearTimeout(timer);reject(error);}
    });
    let results=await request(callback=>new services.Geocoder().addressSearch(query,callback));
    if(!results.length) {
      // 건물·학교 이름은 주소 검색에서 나오지 않으므로 장소 검색으로 이어갑니다.
      results=await request(callback=>new services.Places().keywordSearch(query.includes('서울')?query:'서울 '+query,callback));
    }
    const result=results.find(item=>/서울/.test(item.address_name||item.road_address_name||''));
    if(!result)throw new Error('서울 지역 주소나 장소를 찾지 못했습니다. 도로명주소 또는 정확한 장소명을 입력하세요.');
    const latitude=Number(result.y),longitude=Number(result.x);
    if(!Number.isFinite(latitude)||!Number.isFinite(longitude))throw new Error('검색 결과의 좌표를 확인하세요.');
    return {latitude,longitude};
  }
  window.HospitalLocationSearch={search};
})();
