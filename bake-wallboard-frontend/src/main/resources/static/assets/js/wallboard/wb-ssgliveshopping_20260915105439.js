const companyCodeMapper = {
    0: 0,
    1: 1,
    2: 2,
    4: 5,
    5: 6,
    6: 3,
    981: 3,
    1203: 4,
    1881: 4
};

$(document).ready(function () {
    time_refresh();
	wInitialize();
});
/**
 * 전광판 관련 스크립트
 */
var WallBoard = {
		Const: {
			Center: ["전체","TCK","유베이스","TCK부산","유베이스부산","제휴","MD/PD"]
		},
		PageCode: 0,
		AuthCode: 0,
		Center: 0,
		Rolling: {
			Index: 1,
			Flag: false,
			Sec: 10,
			Interval: {}
		},
		Threshold: {
			Index: 0,
			List: {},
			W0001: {},
			W0002: {},
			W0003: {
				P1: {
					W_Cnt: 999,
					C_Cnt: 999
				},
				P2: {
					W_Cnt: 999,
				}
			}
		},
		CAG: [],
		CSKMain: [],
		CSKMainOnAcd: [],
		CSKDetail: [],
		CSKMinMain: [],
		CIVRAutoOrder: [],
		CIVRSelf: [],
		Page: {
			W0001 : {
			    //응대율 현황
			    sk_inqueue_total: 0,
			    sk_inqueue_order: 0,
			    sk_inqueue_cs: 0,

			    sk_onacd_total: 0,
			    sk_onacd_order: 0,
			    sk_onacd_cs: 0,

			    sk_callsoffered_total: 0,
			    sk_callsoffered_order: 0,
			    sk_callsoffered_cs: 0,

			    sk_acdcalls_total: 0,
			    sk_acdcalls_order: 0,
			    sk_acdcalls_cs: 0,

			    sk_acdper_total: 0,
			    sk_acdper_order: 0,
			    sk_acdper_cs: 0,

                //상담사 업무 현황
                //0.대기,1.인바운드,2.아웃바운드,3.후처리,4.타업무,5.식사,6.휴식,7.교육,8.관리업무,9.ARSn,10.지원업무
			    ag_state: [0,0,0,0,0,0,0,0,0,0,0],
                ag_staffed: 0,

                //세부사항
                sk_detail_list: [ // 29개
                    "KT", "LGU", "SKB", "SKY", "CATV",
                    "CJHTV", "CMB", "Dilive", "HCN", "Tbroad",
                    "TV상품코드", "VVIP", "개인정보", "대표번호", "딜라이브8",
                    "리모콘", "모바일", "민원", "쓱링크", "신규회원",
                    "실버고객", "선물하기", "연동형", "올가홀푸드", "인터넷매체",
                    "재인입", "주문도우미", "카탈로그", "콜봇"
                ],
                sk_detail_inqueue: [],
                sk_detail_callsoffered: [],
                sk_detail_acdcalls: [],
                sk_detail_acdper: [],

                //CS 셀프처리 성공률
                self_list: [ // 10개
                    "반품", "취소", "교환", "옵션변경", "배송",
                    "주문내역", "회수환불", "무통장", "이름변경", "배송지 변경"
                ],
                self_in: [],
                self_success: [],
                self_success_per: [],
                self_in_total: 0,
                self_success_total: 0,
                self_success_per_total: 0,

                //자동주문
                ao_total_in: 0,
                ao_order_in: 0,
                ao_success: 0,
                ao_success_per: 0,
                ao_agent: 0,
                ao_agent_per: 0,
                ao_abandon: 0,
                ao_abandon_per: 0,
                ao_sms: 0,
                ao_sms_per: 0,
                ao_soldout: 0,
                ao_soldout_per: 0,
                ao_ing: 0,

                //시간대별 인입 및 응대율
                hour_total_callsoffered: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                hour_total_acdcalls: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                hour_total_acdper: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                hour_order_callsoffered: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                hour_order_acdcalls: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                hour_order_acdper: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                hour_cs_callsoffered: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                hour_cs_acdcalls: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                hour_cs_acdper: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
			},
			W0002 : {
			    sk_inqueue_total: 0,
			    sk_onacd_total: 0,
			    sk_callsoffered_total: 0,
			    sk_acdcalls_total: 0,
			    sk_acdper_total: 0,

			    //상담사 업무 현황
                //0.대기,1.인바운드,2.아웃바운드,3.후처리,4.타업무,5.식사,6.휴식,7.교육,8.관리업무,9.ARSn,10.지원업무
			    ag_state: [0,0,0,0,0,0,0,0,0,0,0],
                ag_staffed: 0,

                //세부사항
                sk_detail_list: [ // 29개
                    "G마켓", "11번가", "옥션", "쿠팡", "SSG",
                    "티몬", "위메프", "인터파크", "AK몰", "네이버스토어",
                    "카카오톡", "하프클럽", "롯데ON", "패션플러스"
                ],
                sk_detail_inqueue: [],
                sk_detail_callsoffered: [],
                sk_detail_acdcalls: [],
                sk_detail_acdper: [],
			},
			W0003 : {
                sk_inqueue_order: 0,
                sk_onacd_order: 0,

                //세부사항
                sk_detail_list: [ // 29개
                    "KT", "SKB", "Dilive", "KCTV", "서경방송",
                    "CJHTV", "SKY", "HCN", "TBroad", "아름방송",
                    "LG", "CMB", "JCN", "금강방송", "에브리온"
                ],
                sk_detail_inqueue: [],
			}
		}
};

let searchInterval = null;
function wInitialize() {
	WallBoard.Center = $("#wCompanyCode").val();
    WallBoard.Center = companyCodeMapper[WallBoard.Center];
	WallBoard.AuthCode = $("#wAuthCode").val();
	WallBoard.UserCd = $("#wUserCd").val();

    WallBoard.Center = 0;
    WallBoard.AuthCode = "S0001";
    WallBoard.UserCd = "kriverds";

    initCenterBox(WallBoard.AuthCode,WallBoard.Center,true,WallBoard.UserCd);

    getThreshold();
	getRollingSec();

	viewBoard();

//	setData();

//	searchInterval = setInterval(function(){
//		setData();
//	}, 5000);

}

/*
* 센터 선택 DropBox 생성
* 1. 컴포넌트 생성
* 2. 초기상태 부여
* 3. 권한에 따라 컴포넌트 설정
* 4. 클릭 이벤트 생성
*/
function initCenterBox(authCode, centerCode) {
    // 1. 컴포넌트 생성
    let $dropdown = $('#centerDropdown');
    let $button = $('<button></button>').addClass('center-toggle').attr('type', 'button').attr('id', 'centerToggle');
    let $buttonLabel = $('<span></span>').attr('id','centerLabel');
    let $buttonChevron = $('<span>▾</span>').addClass('chevron');

    let $menuDiv = $('<div></div>').addClass('center-menu').attr('id','centerMenu');
    let $a0 = $('<a>전체</a>').addClass('center-item').attr('data-value','0');
    let $a1 = $('<a>TCK</a>').addClass('center-item').attr('data-value','1');
    let $a2 = $('<a>유베이스</a>').addClass('center-item').attr('data-value','2');
    let $a3 = $('<a>TCK부산</a>').addClass('center-item').attr('data-value','3');
    let $a4 = $('<a>유베이스부산</a>').addClass('center-item').attr('data-value','4');
    let $a5 = $('<a>제휴</a>').addClass('center-item').attr('data-value','5');
    let $a6 = $('<a>MD/PD</a>').addClass('center-item').attr('data-value','6');

    // 2. 초기상태 부여
    if(centerCode == 0) {
        $buttonLabel.text('전체');
        $a0.addClass('active');
    } else if(centerCode == 1) {
        $buttonLabel.text('TCK');
        $a1.addClass('active');
    } else if(centerCode == 2) {
        $buttonLabel.text('유베이스');
        $a2.addClass('active');
    } else if(centerCode == 3) {
        $buttonLabel.text('TCK부산');
        $a3.addClass('active');
    } else if(centerCode == 4) {
        $buttonLabel.text('유베이스부산');
        $a4.addClass('active');
    } else if(centerCode == 5) {
        $buttonLabel.text('제휴');
        $a5.addClass('active');
    } else if(centerCode == 6) {
        $buttonLabel.text('MD/PD');
        $a6.addClass('active');
    }
    $button.append($buttonLabel);
    $button.append($buttonChevron);

    // 3. 권한에 따라 컴포넌트 설정
	if(authCode == 'S0001' || authCode == 'S0002' || authCode == 'S0003') { // 시스템관리자, 운영자, CS관리
	    $menuDiv.append($a0);
	    $menuDiv.append($('<div></div>').addClass('center-divider'));
	    $menuDiv.append($a1);
	    $menuDiv.append($a2);
	    $menuDiv.append($a3);
	    $menuDiv.append($a4);
	    $menuDiv.append($('<div></div>').addClass('center-divider'));
	    $menuDiv.append($a5);
	    $menuDiv.append($('<div></div>').addClass('center-divider'));
	    $menuDiv.append($a6);
	} else if(authCode == 'S0004' || authCode == 'S0005' || authCode == 'S0006') { // 센터장 매니저 SV
	    $menuDiv.append($a1);
	    $menuDiv.append($a2);
	    $menuDiv.append($a3);
	    $menuDiv.append($a4);
	    $menuDiv.append($('<div></div>').addClass('center-divider'));
	    $menuDiv.append($a5);
	} else if(authCode == 'S0007') { // MD/PD
	    $menuDiv.append($a6);
	} else if(authCode == 'S0008') { // 제휴
	    $menuDiv.append($a5);
	}
	$dropdown.append($button);
	$dropdown.append($menuDiv);

    // 4. 클릭 이벤트 생성
	$(".center-item").on('click',function() { // dropbox item 눌렀을때
	    const $this = $(this);
	    $("#centerLabel").text($this.text());
	    $(".center-item").each(function() {
	        $(this).removeClass('active');
	    });
	    $this.addClass('active');
	    $("#centerDropdown").removeClass('open');

	    WallBoard.Center = $this.attr('data-value');

	    clearInterval(searchInterval); //데이터 재조회
        setData();
        viewBoard();
        searchInterval = setInterval(function(){
            setData();
        }, 5000);
	});

	document.addEventListener('click', function(e) { // dropbox 외 부분 눌렀을때 닫히게
        var dd = document.getElementById('centerDropdown');
        if (dd.classList.contains('open') && !dd.contains(e.target)) {
            dd.classList.remove('open');
        }
    });

    $("#centerToggle").on('click', function() { // dropbox 눌렀을때 열리게
        $('#centerDropdown').toggleClass('open');
    });
}

/*
* 현재 선택된 Center 기준으로 board를 보여준다.
*/
function viewBoard() {
    console.log(WallBoard.Center);
    $("[data-board]").hide();
    if(WallBoard.Center == 0 || WallBoard.Center == 1 || WallBoard.Center == 2 || WallBoard.Center == 3 || WallBoard.Center == 4) {
        $("[data-board='1']").show();
    } else if (WallBoard.Center == 5) {
        $("[data-board='2']").show();
    } else if (WallBoard.Center == 6) {
        $("[data-board='3']").show();
    } else {
        $("[data-board='1']").show();
    }

}

/**
 * 임계치 값을 가져온다.
**/
function getThreshold(){
	var param = {"code" : WallBoard.PageCode};
	$.ajax({
		type: "POST",
		url: "/wallboard/selectThreshold",
		data: JSON.stringify(param),
		contentType: "application/json",
		success: function(res) {
			if(res.list.length > 0) {
				WallBoard.Threshold.List = res.list;
				setThreshold();
			}
		}
	});
}

/**
 * 화면 롤링 시간을 가져온다.
**/
function getRollingSec(){
	var param = {};
	$.ajax({
		type: "POST",
		url: "/wallboard/selectRolling",
		data: JSON.stringify(param),
		contentType: "application/json",
		success: function(res){
			if(res.list.length > 0){
				WallBoard.Rolling.Sec = res.list[0].data1;
			}
		}
	});
}

/*
* 현재 선택된 Center 기준으로 화면에 데이터를 뿌려준다.
* 1. 컨택센터 / 제휴 / MDPD 기준으로 프로세스 진행
* 2. DB에서 데이터 가져옴
* 3. 가져온 데이터 Object에 세팅
* 4. 화면에 데이터 뿌려줌
*/
function setData(){
	if(WallBoard.Center == 5){ // 제휴
		WallBoard.PageCode = 2;
		setData_W0002();
	} else if(WallBoard.Center == 6){// MD/PD
		WallBoard.PageCode = 3;
		setData_W0003();
	} else{
		WallBoard.PageCode = 1;
		setData_W0001();
	}
	time_refresh();
}
/**
 * 화면에 맞는 데이터 조회
**/
function setData_W0001(){
    getDB_W0001.CAG(function() {
        setPage_W0001.CAG();
        viewPage_W0001.CAG();
    });
    getDB_W0001.CSKMain(function() {
        setPage_W0001.CSKMain();
        viewPage_W0001.CSKMain();
    });
    getDB_W0001.CSKMainOnAcd(function() {
        setPage_W0001.CSKMainOnAcd();
        viewPage_W0001.CSKMainOnAcd();
    });
    getDB_W0001.CSKDetail(function() {
        setPage_W0001.CSKDetail();
        viewPage_W0001.CSKDetail();
    });
    getDB_W0001.CSKMinMain(function() {
        setPage_W0001.CSKMinMain();
        viewPage_W0001.CSKMinMain();
    });
    getDB_W0001.CIVRAutoOrder(function() {
        setPage_W0001.CIVRAutoOrder();
        viewPage_W0001.CIVRAutoOrder();
    });
    getDB_W0001.CIVRSelf(function() {
        setPage_W0001.CIVRSelf();
        viewPage_W0001.CIVRSelf();
    });
}
function setData_W0002(){
    getDB_W0002.CAG(function() {
        setPage_W0002.CAG();
        viewPage_W0002.CAG();
    });
    getDB_W0002.CSKMain(function() {
        setPage_W0002.CSKMain();
        viewPage_W0002.CSKMain();
    });
    getDB_W0002.CSKMainOnAcd(function() {
        setPage_W0002.CSKMainOnAcd();
        viewPage_W0002.CSKMainOnAcd();
    });
    getDB_W0002.CSKDetail(function() {
        setPage_W0002.CSKDetail();
        viewPage_W0002.CSKDetail();
    });
}
function setData_W0003(){
    getDB_W0003.CSKMain(function() {
        setPage_W0003.CSKMain();
        viewPage_W0003.CSKMain();
    });
    getDB_W0003.CSKMainOnAcd(function() {
        setPage_W0003.CSKMainOnAcd();
        viewPage_W0003.CSKMainOnAcd();
    });
    getDB_W0003.CSKDetail(function() {
        setPage_W0003.CSKDetail();
        viewPage_W0003.CSKDetail();
    });
}

/**
 * 데이터 DB조회
**/
var getDB_W0001 = {
        // 넘긴 파라미터로 cagentgroup 조회 to-be cagentgroup 없음 조직으로 구해야함.
        // 팀의 제휴 플래그로 제휴 구분
		CAG : function(callback){
			var agentgroup = '';
			if(WallBoard.Center == 0){
				agentgroup = '일반상담사그룹';
			}else if(WallBoard.Center == 1){
				agentgroup = 'T_일반';
			}else if(WallBoard.Center == 2){
				agentgroup = 'U_일반';
			}else if(WallBoard.Center == 3){
				agentgroup = 'B_일반';
			}else if(WallBoard.Center == 4){
				agentgroup = 'U_B_일반';
			}else if(WallBoard.Center == 6){
				agentgroup = '제휴상담사그룹';
			} else {
			    console.log("CAG 잘못된 센터코드");
			    return;
			}

			var param = {"agentgroup" : agentgroup};
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCAG",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CAG = res.list;
						if(callback) callback();
					}
				}
			});
		},
		// 넘긴 파라미터로 CSkill 조회
		// 큐그룹에 전광판 플래그 생김.
		CSKMain : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSK",
				data: JSON.stringify({skills: "CS;전체;주문"}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKMain = res.list;
						if(callback) callback();
					}
				}
			});
		},
		// query에서 UNION 전체는 CS+주문
		CSKMainOnAcd : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSKOnAcd",
				data: JSON.stringify({}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKMainOnAcd = res.list;
						if(callback) callback();
					}
				}
			});
		},
		CSKDetail : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSK/detail",
				data: JSON.stringify({}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKDetail = res.list;
						if(callback) callback();
					}
				}
			});
		},
		CSKMinMain : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSKMin",
				data: JSON.stringify({}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKMinMain = res.list;
						if(callback) callback();
					}
				}
			});
		},
		CIVRAutoOrder : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCIVR",
				data: JSON.stringify({}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CIVRAutoOrder = res.list;
						if(callback) callback();
					}
				}
			});
		},
		CIVRSelf : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCIVR",
				data: JSON.stringify({}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CIVRSelf = res.list;
						if(callback) callback();
					}
				}
			});
		}
};

var getDB_W0002 =
		CAG : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCAG/partner",
				data: JSON.stringify({}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CAG = res.list;
						if(callback) callback();
					}
				}
			});
		},
		CSKMain : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSK/partner",
				data: JSON.stringify({}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKMain = res.list;
						if(callback) callback();
					}
				}
			});
		},
		CSKMainOnAcd : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSKOnAcd/partner",
				data: JSON.stringify({}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKMainOnAcd = res.list;
						if(callback) callback();
					}
				}
			});
		},
		CSKDetail : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSK/detail/partner",
				data: JSON.stringify({}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKDetail = res.list;
						if(callback) callback();
					}
				}
			});
		}
};

var getDB_W0003 =
		CSKMain : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSK/mdpd",
				data: JSON.stringify({}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKMain = res.list;
						if(callback) callback();
					}
				}
			});
		},
		CSKMainOnAcd : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSKOnAcd/mdpd",
				data: JSON.stringify({}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKMainOnAcd = res.list;
						if(callback) callback();
					}
				}
			});
		},
		CSKDetail : function(callback){
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSK/detail/mdpd",
				data: JSON.stringify({}),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKDetail = res.list;
						if(callback) callback();
					}
				}
			});
		}
};

/**
 * 콜센터용 화면 데이터 세팅
**/
var setPage_W0001 = {
    CAG: function() {
        if(WallBoard.CAG[0] != undefined){
            WallBoard.Page.W0001.ag_state[0] = WallBoard.CAG[0].available; // 대기 인원
            WallBoard.Page.W0001.ag_state[1] = WallBoard.CAG[0].onacd; 	// 인바운드 인원
            WallBoard.Page.W0001.ag_state[2] = WallBoard.CAG[0].onauxout; // 아웃바운드 인원
            WallBoard.Page.W0001.ag_state[3] = WallBoard.CAG[0].onacw; // 후처리 상태 인원
            WallBoard.Page.W0001.ag_state[4] = WallBoard.CAG[0].onaux1; // 타업무 상태 - ReasonCode=1
            WallBoard.Page.W0001.ag_state[5] = WallBoard.CAG[0].onaux2; // 식사 상태 - ReasonCode=2
            WallBoard.Page.W0001.ag_state[6] = WallBoard.CAG[0].onaux3; // 휴식 상태 - ReasonCode=3
            WallBoard.Page.W0001.ag_state[7] = WallBoard.CAG[0].onaux4; // 교육 상태 - ReasonCode=4
            WallBoard.Page.W0001.ag_state[8] = WallBoard.CAG[0].onaux5; // 관리업무 상태 - ReasonCode=5
            WallBoard.Page.W0001.ag_state[9] = WallBoard.CAG[0].onaux6; // ARSn 상태 - ReasonCode=6
            WallBoard.Page.W0001.ag_state[10] = WallBoard.CAG[0].onaux7; //지원업무 상태 - ReasonCode=7

            WallBoard.Page.W0001.ag_staffed = WallBoard.CAG[0].staffed; // 로그인 인원
        }
    },
    CSKMain: function() { // 1.전체 2.주문 3.CS
        WallBoard.Page.W0001.sk_inqueue_total = Number(WallBoard.CSKMain[0].inqueue);
        WallBoard.Page.W0001.sk_inqueue_order = Number(WallBoard.CSKMain[1].inqueue);
        WallBoard.Page.W0001.sk_inqueue_cs = Number(WallBoard.CSKMain[2].inqueue);

        WallBoard.Page.W0001.sk_callsoffered_total = Number(WallBoard.CSKMain[0].callsoffered);
        WallBoard.Page.W0001.sk_callsoffered_order = Number(WallBoard.CSKMain[1].callsoffered);
        WallBoard.Page.W0001.sk_callsoffered_cs = Number(WallBoard.CSKMain[2].callsoffered);

        WallBoard.Page.W0001.sk_acdcalls_total = Number(WallBoard.CSKMain[0].acdcalls);
        WallBoard.Page.W0001.sk_acdcalls_order = Number(WallBoard.CSKMain[1].acdcalls);
        WallBoard.Page.W0001.sk_acdcalls_cs = Number(WallBoard.CSKMain[2].acdcalls);

        WallBoard.Page.W0001.sk_acdper_total = WallBoard.Page.W0001.sk_callsoffered_total == 0 ? 0 : Math.round( (WallBoard.Page.W0001.sk_acdcalls_total / WallBoard.Page.W0001.sk_callsoffered_total)*1000 ) / 10 ;
        WallBoard.Page.W0001.sk_acdper_order = WallBoard.Page.W0001.sk_callsoffered_order == 0 ? 0 : Math.round( (WallBoard.Page.W0001.sk_acdcalls_order / WallBoard.Page.W0001.sk_callsoffered_order)*1000 ) / 10 ;
        WallBoard.Page.W0001.sk_acdper_cs = WallBoard.Page.W0001.sk_callsoffered_cs == 0 ? 0 : Math.round( (WallBoard.Page.W0001.sk_acdcalls_cs / WallBoard.Page.W0001.sk_callsoffered_cs)*1000 ) / 10 ;
    },
    CSKMainOnAcd: function() {
        WallBoard.Page.W0001.sk_onacd_total = Number(WallBoard.CSKOnAcd[1].onacd)+Number(WallBoard.CSKOnAcd[2].onacd);
        WallBoard.Page.W0001.sk_onacd_order = Number(WallBoard.CSKOnAcd[1].onacd);
        WallBoard.Page.W0001.sk_onacd_cs = Number(WallBoard.CSKOnAcd[2].onacd);
    },
    CSKDetail: function() {
        for(let i = 0; i < WallBoard.Page.W0001.sk_detail_list.length; i++) {
            WallBoard.Page.W0001.sk_detail_inqueue[i] = WallBoard.CSKDetail[i].inqueue;
            WallBoard.Page.W0001.sk_detail_callsoffered[i] = WallBoard.CSKDetail[i].callsoffered;
            WallBoard.Page.W0001.sk_detail_acdcalls[i] = WallBoard.CSKDetail[i].acdcalls;
            WallBoard.Page.W0001.sk_detail_acdper[i] = WallBoard.Page.W0001.sk_detail_callsoffered[i] == 0 ? 0 : Math.round( (WallBoard.Page.W0001.sk_detail_acdcalls[i] / WallBoard.Page.W0001.sk_detail_callsoffered[i])*1000 ) / 10 ;
        }
    },
    CSKMinMain: function() {
        WallBoard.CSKMinMain.forEach(n => {
            const idx = Number(n.creation_date.substr(8,2));
            if(n.item == "전체") {
                WallBoard.Page.W0001.hour_total_callsoffered[idx] = n.callsoffered;
                WallBoard.Page.W0001.hour_total_acdcalls[idx] = n.acdcalls;
                WallBoard.Page.W0001.hour_total_acdper[idx] = n.callsoffered == 0 ? 0 : Math.round( (n.acdcalls / n.callsoffered)*1000 ) / 10 ;
            } else if(n.item == "주문") {
                WallBoard.Page.W0001.hour_order_callsoffered[idx] = n.callsoffered;
                WallBoard.Page.W0001.hour_order_acdcalls[idx] = n.acdcalls;
                WallBoard.Page.W0001.hour_order_acdper[idx] = n.callsoffered == 0 ? 0 : Math.round( (n.acdcalls / n.callsoffered)*1000 ) / 10 ;
            } else if(n.item == "CS") {
                WallBoard.Page.W0001.hour_cs_callsoffered[idx] = n.callsoffered;
                WallBoard.Page.W0001.hour_cs_acdcalls[idx] = n.acdcalls;
                WallBoard.Page.W0001.hour_cs_acdper[idx] = n.callsoffered == 0 ? 0 : Math.round( (n.acdcalls / n.callsoffered)*1000 ) / 10 ;
            }
        });
    },
    CIVRAutoOrder: function() {
        WallBoard.Page.W0001.ao_total_in = WallBoard.CIVRAutoOrder[0].itm_cnt;
		WallBoard.Page.W0001.ao_order_in = WallBoard.CIVRAutoOrder[1].itm_cnt;
		WallBoard.Page.W0001.ao_success = WallBoard.CIVRAutoOrder[2].itm_cnt;
		WallBoard.Page.W0001.ao_agent = WallBoard.CIVRAutoOrder[3].itm_cnt;
		WallBoard.Page.W0001.ao_abandon = WallBoard.CIVRAutoOrder[4].itm_cnt;
		WallBoard.Page.W0001.ao_sms = WallBoard.CIVRAutoOrder[5].itm_cnt;
		WallBoard.Page.W0001.ao_soldout = WallBoard.CIVRAutoOrder[6].itm_cnt;

		WallBoard.Page.W0001.ao_success_per = WallBoard.CIVRAutoOrder[2].itm_rt;
		WallBoard.Page.W0001.ao_agent_per = WallBoard.CIVRAutoOrder[3].itm_rt;
		WallBoard.Page.W0001.ao_abandon_per = WallBoard.CIVRAutoOrder[4].itm_rt;
    },
    CIVRSelf: function() {
        WallBoard.Page.W0001.self_in = [];
        WallBoard.Page.W0001.self_success = [];
        WallBoard.Page.W0001.self_success_per = [];

        WallBoard.Page.W0001.self_in_total = 0;
        WallBoard.Page.W0001.self_success_total = 0;
        WallBoard.Page.W0001.self_success_per_total = 0;

        WallBoard.CIVRSelf.forEach(n => {
            WallBoard.Page.W0001.self_in.push(n.in);
            WallBoard.Page.W0001.self_success.push(n.success);
            WallBoard.Page.W0001.self_success_per.push(n.success_per);

            WallBoard.Page.W0001.self_in_total += n.in;
            WallBoard.Page.W0001.self_success_total += n.success;
        });

        WallBoard.Page.W0001.self_success_per_total = WallBoard.Page.W0001.self_in_total == 0 ? 0 : Math.round( (WallBoard.Page.W0001.self_success_total / WallBoard.Page.W0001.self_in_total)*1000 ) / 10 ;
    }
};

/**
 * 화면 갱신
**/
var viewPage_W0001 = {
    CAG: function() {
        $("[data-class='ag_state_0']").text(WallBoard.Page.W0001.ag_state[0]);
        $("[data-class='ag_state_1']").text(WallBoard.Page.W0001.ag_state[1]);
        $("[data-class='ag_state_2']").text(WallBoard.Page.W0001.ag_state[2]);
        $("[data-class='ag_state_3']").text(WallBoard.Page.W0001.ag_state[3]);
        $("[data-class='ag_state_4']").text(WallBoard.Page.W0001.ag_state[4]);
        $("[data-class='ag_state_5']").text(WallBoard.Page.W0001.ag_state[5]);
        $("[data-class='ag_state_6']").text(WallBoard.Page.W0001.ag_state[6]);
        $("[data-class='ag_state_7']").text(WallBoard.Page.W0001.ag_state[7]);
        $("[data-class='ag_state_8']").text(WallBoard.Page.W0001.ag_state[8]);
        $("[data-class='ag_state_9']").text(WallBoard.Page.W0001.ag_state[9]);
        $("[data-class='ag_state_10']").text(WallBoard.Page.W0001.ag_state[10]);

        $("[data-class='ag_staffed']").text(WallBoard.Page.W0001.ag_staffed);
    },
    CSKMain: function() {
        $("[data-class='sk_inqueue_total']").text(WallBoard.Page.W0001.sk_inqueue_total);
        $("[data-class='sk_inqueue_order']").text(WallBoard.Page.W0001.sk_inqueue_order);
        $("[data-class='sk_inqueue_cs']").text(WallBoard.Page.W0001.sk_inqueue_cs);

        $("[data-class='sk_callsoffered_total']").text(addComma(WallBoard.Page.W0001.sk_callsoffered_total));
        $("[data-class='sk_callsoffered_order']").text(addComma(WallBoard.Page.W0001.sk_callsoffered_order));
        $("[data-class='sk_callsoffered_cs']").text(addComma(WallBoard.Page.W0001.sk_callsoffered_cs));

        $("[data-class='sk_acdcalls_total']").text(addComma(WallBoard.Page.W0001.sk_acdcalls_total));
        $("[data-class='sk_acdcalls_order']").text(addComma(WallBoard.Page.W0001.sk_acdcalls_order));
        $("[data-class='sk_acdcalls_cs']").text(addComma(WallBoard.Page.W0001.sk_acdcalls_cs));

        $("[data-class='sk_acdper_total']").text(WallBoard.Page.W0001.sk_acdper_total);
        $("[data-class='sk_acdper_order']").text(WallBoard.Page.W0001.sk_acdper_order);
        $("[data-class='sk_acdper_cs']").text(WallBoard.Page.W0001.sk_acdper_cs);

        addPercent($("[data-class='sk_acdper_total']"));
        addPercent($("[data-class='sk_acdper_order']"));
        addPercent($("[data-class='sk_acdper_cs']"));
    },
    CSKMainOnAcd: function() {
        $("[data-class='sk_onacd_total']").text(WallBoard.Page.W0001.sk_onacd_total);
        $("[data-class='sk_onacd_order']").text(WallBoard.Page.W0001.sk_onacd_order);
        $("[data-class='sk_onacd_cs']").text(WallBoard.Page.W0001.sk_onacd_cs);
    },
    CSKDetail: function() {
        for(let ia = 0; i < WallBoard.Page.W0001.sk_detail_list.length; i++) {
            $("[data-class='sk_detail_callsoffered_"+i+"']").text(addComma(WallBoard.Page.W0001.sk_detail_callsoffered[i]));
            $("[data-class='sk_detail_acdcalls_"+i+"']").text(addComma(WallBoard.Page.W0001.sk_detail_acdcalls[i]));
            $("[data-class='sk_detail_acdper_"+i+"']").text(WallBoard.Page.W0001.sk_detail_acdper[i]);

            perThreshold($("[data-class='sk_detail_acdper_"+i+"']"));
            addPercent($("[data-class='sk_detail_acdper_"+i+"']"));
        }
    },
    CSKMinMain: function() {
        for(let i = 0; i < WallBoard.Page.W0001.hour_total_callsoffered.length; i++) {
            $("[data-class='hour_total_callsoffered_"+i+"']").text(addComma(WallBoard.Page.W0001.hour_total_callsoffered[i]));
            $("[data-class='hour_order_callsoffered_"+i+"']").text(addComma(WallBoard.Page.W0001.hour_order_callsoffered[i]));
            $("[data-class='hour_cs_callsoffered_"+i+"']").text(addComma(WallBoard.Page.W0001.hour_cs_callsoffered[i]));
            $("[data-class='hour_total_acdper_"+i+"']").text(WallBoard.Page.W0001.hour_total_acdper[i]);

            perThreshold($("[data-class='hour_total_acdper_"+i+"']"));
            addPercent($("[data-class='hour_total_acdper_"+i+"']"));
        }
    },
    CIVRAutoOrder: function() {
        $("[data-class='ao_order_in']").text(addComma(WallBoard.Page.W0001.ao_order_in));
        $("[data-class='ao_success']").text(addComma(WallBoard.Page.W0001.ao_success));
        $("[data-class='ao_agent']").text(addComma(WallBoard.Page.W0001.ao_agent));
        $("[data-class='ao_abandon']").text(addComma(WallBoard.Page.W0001.ao_abandon));
        $("[data-class='ao_soldout']").text(addComma(WallBoard.Page.W0001.ao_soldout));
        $("[data-class='ao_success_per']").text(WallBoard.Page.W0001.ao_success_per);

        perThreshold($("[data-class='ao_success_per']"));
        addPercent($("[data-class='ao_success_per']"));
    },
    CIVRSelf: function() {
        for(let i = 0; i < WallBoard.Page.W0001.self_list.length; i++) {
            $("[data-class='self_in_"+i+"']").text(addComma(WallBoard.Page.W0001.self_in[i]));
            $("[data-class='self_success_"+i+"']").text(addComma(WallBoard.Page.W0001.self_success[i]));
            $("[data-class='self_success_per_"+i+"']").text(WallBoard.Page.W0001.self_success_per[i]);

            perThreshold($("[data-class='self_success_per_"+i+"']"));
            addPercent($("[data-class='self_success_per_"+i+"']"));
        }

        $("[data-class='self_in_total']").text(addComma(WallBoard.Page.W0001.self_in_total));
        $("[data-class='self_success_total']").text(addComma(WallBoard.Page.W0001.self_success_total));
        $("[data-class='self_success_per_total']").text(WallBoard.Page.W0001.self_success_per_total);

        perThreshold($("[data-class='self_success_per_total']"));
        addPercent($("[data-class='self_success_per_total']"));
    }
}


/**
 * MD/PD용 임계치를 설정한다.
**/
function setThreshold(){
	for (var i = 0; i < WallBoard.Threshold.List.length; i++) {
		var code = WallBoard.Threshold.List[i].code;
		var data1 = Number(WallBoard.Threshold.List[i].data1);
		if(code.indexOf("P1_W_CNT")>-1){
			WallBoard.Threshold.W0003.P1.W_Cnt = data1;
		}else if(code.indexOf("P1_C_CNT")>-1){
			WallBoard.Threshold.W0003.P1.C_Cnt = data1;
		}else if(code.indexOf("P2_W_CNT")>-1){
			WallBoard.Threshold.W0003.P2.W_Cnt = data1;
		}
	}
}

/**
 * 화면 상단의 표기 시각을 리프레시 한다.
**/
function time_refresh(){
    $("[data-time='top']").text(getCurrentDateTimeText());
}

function getCurrentDateTimeText() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    const days = ['일', '월', '화', '수', '목', '금', '토'];
    const dayOfWeek = days[now.getDay()];

    const hour = String(now.getHours()).padStart(2, '0');
    const minute = String(now.getMinutes()).padStart(2, '0');
    const second = String(now.getSeconds()).padStart(2, '0');

    return `${year}.${month}.${day} (${dayOfWeek}) ${hour}:${minute}:${second} 기준`;
}

/**
 * 로그아웃 한다.
**/
function logout(){
	location.href = '/api/logout';
}

/**
 * 전광판을 닫는다.
 */
function wallboard_close(){
	if(WallBoard.AuthCode == 'S0007'){
		location.href = '/api/logout';
	}else{
		window.close();
	}
}

function addPercent(obj) {
     obj.each(function() {
        let $this = $(this);

        if ($this.is("[data-rate]")) {
            let text = $this.text();

            if (!text.endsWith('%')) {
                $this.text(text + '%');
            }
        }
    });
}

function addComma(value) {
    if (value === null || value === undefined || value === '') {
        return '';
    }

    return Number(value).toLocaleString();
}

function perThreshold(obj) {
    obj.each(function() {
        let $this = $(this);

        if ($this.is("[data-rate]")) {
            $this.removeClass("c-success");
            $this.removeClass("c-accent");
            $this.removeClass("c-warning");
            let text = $this.text();
            if(Number(text) >= 95) {
                $this.addClass("c-success");
            } else if(Number(text) >= 90) {
                $this.addClass("c-accent");
            } else {
                $this.addClass("c-warning");
            }
        }
    });
}

function showPanel(which) {
    var hourly = document.getElementById('hourly-view');
    var detail = document.getElementById('detail-view');
    var tabHourly = document.getElementById('tab-hourly');
    var tabDetail = document.getElementById('tab-detail');
    if (which === 'detail') {
        hourly.classList.add('hidden');
        detail.classList.remove('hidden');
        tabHourly.classList.remove('active');
        tabDetail.classList.add('active');
    } else {
        hourly.classList.remove('hidden');
        detail.classList.add('hidden');
        tabDetail.classList.remove('active');
        tabHourly.classList.add('active');
    }
}