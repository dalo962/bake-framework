$(document).ready(function () {
    time_refresh();
	wInitialize();
});
/**
 * 전광판 관련 스크립트
 */
var WallBoard = {
		Const: {
			Center: ["전체","TCK","유베이스","메타넷","MD/PD","제휴","TCK부산","메타넷대구","유베이스부산"]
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
			W0001: {
			    P1: {
			        W_Cnt: 10
			    }
			},
			W0002: {
			    P1: {
			        W_Cnt: 10
			    }
			},
			W0003: {
				P1: {
					W_Cnt: 10,
					C_Cnt: 999
				},
				P2: {
					W_Cnt: 999,
				}
			}
		},
		VoiceBoot: {
			Vdn: "71298", // 78989
			UseYn: "N",
		},
		CAG: {
			List: {}
		},
		CSK: {
			List: {}
		},
		CSKOnAcd: {
			List : {}
		},
		CSKMin: {
			List: {}
		},
		AcdperLogin: {
			List: {}
		},
		OrderCS: {
			List: {}
		},
		CIVR: {
			List: {}
		},
		CVB: {
			List: {}
		},
		Chart: {
			Agent: [
				{},
				{data: null},
				{data: null}
			],
			Total: {},
			AcdperLogin: {},
			OrderCS: {},
		},
		Page: {
			W0001 : {
				P1: {
					sk_inqueue_total_l: 0,		// 총 대기호 라지

					sk_inqueue_total_s: 0,		// 총 대기호 스몰
					sk_inqueue_1: 0,			// 주문 대기호
					sk_inqueue_2: 0,			// CS/기타 대기호

					sk_onacd_total: 0,			// 총 통화호
					sk_onacd_1: 0,				// 주문 통화호
					sk_onacd_2: 0,				// CS/기타 통화호

					sk_callsoffered_total: 0,	// 총 인입호
					sk_callsoffered_1: 0,		// 주문 인입호
					sk_callsoffered_2: 0,		// CS/기타 인입호

					sk_acdcalls_total: 0,		// 총 응답호
					sk_acdcalls_1: 0,			// 주문 응답호
					sk_acdcalls_2: 0,			// CS/기타 응답호

					sk_acdper_total: 0,			// 총 응답률
					sk_acdper_1: 0,				// 주문 응답률
					sk_acdper_2: 0,				// CS/기타 응답률

					ag_state: [0,0,0,0,0,0,0,0,0,0,0],	// 상담원 상태 상세
					ag_staffed: 0,				// 총 로그인 수
				},
				P2: {
					sk_inqueue_1: 0,
					sk_inqueue_2: 0,
					sk_inqueue_3: 0,
					sk_inqueue_4: 0,
					sk_inqueue_5: 0,
					sk_inqueue_6: 0,

					sk_callsoffered_1: 0,
					sk_callsoffered_2: 0,
					sk_callsoffered_3: 0,
					sk_callsoffered_4: 0,
					sk_callsoffered_5: 0,
					sk_callsoffered_6: 0,

					sk_acdcalls_1: 0,
					sk_acdcalls_2: 0,
					sk_acdcalls_3: 0,
					sk_acdcalls_4: 0,
					sk_acdcalls_5: 0,
					sk_acdcalls_6: 0,

					sk_acdper_1: 0,
					sk_acdper_2: 0,
					sk_acdper_3: 0,
					sk_acdper_4: 0,
					sk_acdper_5: 0,
					sk_acdper_6: 0,
				},
				P3: {
					sk_inqueue_1: 0,
					sk_inqueue_2: 0,
					sk_inqueue_3: 0,
					sk_inqueue_4: 0,
					sk_inqueue_5: 0,
					sk_inqueue_6: 0,

					sk_callsoffered_1: 0,
					sk_callsoffered_2: 0,
					sk_callsoffered_3: 0,
					sk_callsoffered_4: 0,
					sk_callsoffered_5: 0,
					sk_callsoffered_6: 0,

					sk_acdcalls_1: 0,
					sk_acdcalls_2: 0,
					sk_acdcalls_3: 0,
					sk_acdcalls_4: 0,
					sk_acdcalls_5: 0,
					sk_acdcalls_6: 0,

					sk_acdper_1: 0,
					sk_acdper_2: 0,
					sk_acdper_3: 0,
					sk_acdper_4: 0,
					sk_acdper_5: 0,
					sk_acdper_6: 0,
				},
				P4: {
					sk_inqueue_1: 0,
					sk_inqueue_2: 0,
					sk_inqueue_3: 0,
					sk_inqueue_4: 0,
					sk_inqueue_5: 0,
					sk_inqueue_6: 0,

					sk_callsoffered_1: 0,
					sk_callsoffered_2: 0,
					sk_callsoffered_3: 0,
					sk_callsoffered_4: 0,
					sk_callsoffered_5: 0,
					sk_callsoffered_6: 0,

					sk_acdcalls_1: 0,
					sk_acdcalls_2: 0,
					sk_acdcalls_3: 0,
					sk_acdcalls_4: 0,
					sk_acdcalls_5: 0,
					sk_acdcalls_6: 0,

					sk_acdper_1: 0,
					sk_acdper_2: 0,
					sk_acdper_3: 0,
					sk_acdper_4: 0,
					sk_acdper_5: 0,
					sk_acdper_6: 0,
				},
				P5: {
					ao_total_in: 0,
					ao_total_orderin: 0,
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
				},
				P6: {
					ac_total_in: 0,
					ac_success: 0,
					ac_success_per: 0,
					ar_total_in: 0,
					ar_success: 0,
					ar_success_per: 0,
					acr_agent: 0,
					acr_agent_per: 0,
				},
				P7: {
					sk_callsoffered_total: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
					sk_acdcalls_total: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
					sk_acdper_total: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
				},
				P8: {
					sk_callsoffered_total: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
					sk_acdcalls_total: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
					sk_acdper_total: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
					ag_login_curr: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
				},
				P9: {
					order_callsoffered_total: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
					cs_callsoffered_total: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
				},
				P10: {
					sk_inqueue_1: 0,
					sk_inqueue_2: 0,
					sk_inqueue_3: 0,
					/*
					sk_inqueue_4: 0,
					sk_inqueue_5: 0,
					sk_inqueue_6: 0,
					*/
					sk_callsoffered_1: 0,
					sk_callsoffered_2: 0,
					sk_callsoffered_3: 0,
					/*
					sk_callsoffered_4: 0,
					sk_callsoffered_5: 0,
					sk_callsoffered_6: 0,
					*/
					sk_acdcalls_1: 0,
					sk_acdcalls_2: 0,
					sk_acdcalls_3: 0,
					/*
					sk_acdcalls_4: 0,
					sk_acdcalls_5: 0,
					sk_acdcalls_6: 0,
					*/
					sk_acdper_1: 0,
					sk_acdper_2: 0,
					sk_acdper_3: 0,
					/*
					sk_acdper_4: 0,
					sk_acdper_5: 0,
					sk_acdper_6: 0,
					*/
				},
				P11: {
					vb_calls: 0,
					vb_deasang: 0,
					vb_incalls: 0,
					vb_errcalls: 0,
					vb_anscalls: 0,
				
					sk_inqueue: 0,
					sk_callsoffered: 0,
					sk_acdcalls: 0,
					sk_acdper: 0,
				},
			},
			W0002 : {
				P1: {
					sk_inqueue_total_l: 0,		// 총 대기호 라지

					sk_inqueue_total_s: 0,		// 총 대기호 스몰

					sk_onacd_total: 0,			// 총 통화호

					sk_callsoffered_total: 0,	// 총 인입호

					sk_acdcalls_total: 0,		// 총 응답호

					sk_acdper_total: 0,			// 총 응답률

					ag_state: [0,0,0,0,0,0,0,0,0,0,0],	// 상담원 상태 상세
					ag_staffed: 0,				// 총 로그인 수
				},
				P2: {
					sk_inqueue_1: 0,
					sk_inqueue_2: 0,
					sk_inqueue_3: 0,
					sk_inqueue_4: 0,
					sk_inqueue_5: 0,
					sk_inqueue_6: 0,

					sk_callsoffered_1: 0,
					sk_callsoffered_2: 0,
					sk_callsoffered_3: 0,
					sk_callsoffered_4: 0,
					sk_callsoffered_5: 0,
					sk_callsoffered_6: 0,

					sk_acdcalls_1: 0,
					sk_acdcalls_2: 0,
					sk_acdcalls_3: 0,
					sk_acdcalls_4: 0,
					sk_acdcalls_5: 0,
					sk_acdcalls_6: 0,

					sk_acdper_1: 0,
					sk_acdper_2: 0,
					sk_acdper_3: 0,
					sk_acdper_4: 0,
					sk_acdper_5: 0,
					sk_acdper_6: 0,
				},
				P3: {
					sk_inqueue_1: 0,
					sk_inqueue_2: 0,
					sk_inqueue_3: 0,
					sk_inqueue_4: 0,
					sk_inqueue_5: 0,
					sk_inqueue_6: 0,

					sk_callsoffered_1: 0,
					sk_callsoffered_2: 0,
					sk_callsoffered_3: 0,
					sk_callsoffered_4: 0,
					sk_callsoffered_5: 0,
					sk_callsoffered_6: 0,

					sk_acdcalls_1: 0,
					sk_acdcalls_2: 0,
					sk_acdcalls_3: 0,
					sk_acdcalls_4: 0,
					sk_acdcalls_5: 0,
					sk_acdcalls_6: 0,

					sk_acdper_1: 0,
					sk_acdper_2: 0,
					sk_acdper_3: 0,
					sk_acdper_4: 0,
					sk_acdper_5: 0,
					sk_acdper_6: 0
				},
				P4: {
					sk_inqueue_1: 0,
					sk_inqueue_2: 0,

					sk_callsoffered_1: 0,
					sk_callsoffered_2: 0,

					sk_acdcalls_1: 0,
					sk_acdcalls_2: 0,

					sk_acdper_1: 0,
					sk_acdper_2: 0,
				}
			},
			W0003 : {
				P1: {
					sk_inqueue_total: 0,
					sk_onacd_total: 0
				},
				P2: {
					sk_inqueue_1: 0,
					sk_inqueue_2: 0,
					sk_inqueue_3: 0,
					sk_inqueue_4: 0,
					sk_inqueue_5: 0,
					sk_inqueue_6: 0,
					sk_inqueue_7: 0,
					sk_inqueue_8: 0,
					sk_inqueue_9: 0,
					sk_inqueue_10: 0,
					sk_inqueue_11: 0,
					sk_inqueue_12: 0,
					sk_inqueue_13: 0,
					sk_inqueue_14: 0,
					sk_inqueue_15: 0,
				}
			}
		}
};
function wInitNav(authCode, centerCode, first, userCd){
	if(authCode == 'S0001' || authCode == 'S0002' || authCode == 'S0003'){ // 시스템관리자, 운영자, CS관리
		if(centerCode == 1 || centerCode == 0){
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				select_center(0);
			}
		}
		if(centerCode == 1){
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				select_center(0);
			}
		}else if(centerCode == 2){
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				select_center(1);
			}
		}else if(centerCode == 3){
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				select_center(2);
			}
		}else if(centerCode == 4){
			$(".wgrp1").hide();
			$(".wgrp2").show();
			$(".wgrp3").hide();
			if(first){
				//select_center(3);
				select_center(1);
			}
		}else if(centerCode == 5){
			$(".wgrp1").hide();
			$(".wgrp2").hide();
			$(".wgrp3").show();
			if(first){
				select_center(5);
			}
		}else if(centerCode == 6 || centerCode == 981){ // 개발, 운영 TCK부산 DBID
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				select_center(6);
			}
		}else if(centerCode == 863 || centerCode == 1121){ // 개발, 운영 메타넷대구 DBID
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				//select_center(7);
				select_center(1);
			}
		}else if(centerCode == 1203 || centerCode == 1881){ // 개발, 운영 유베이스부산 DBID
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				select_center(8);
			}
		}else{
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				select_center(0);
			}
		}
		
		/*if(WallBoard.VoiceBoot.UseYn == "Y")
		{
			if(centerCode == 4 || centerCode == 5)
			{
				$("#nav_1_11").hide();
			}
			else
			{
				$("#nav_1_11").show();
			}
		}
		else
		{
			$("#nav_1_11").hide();
		}*/

		/*
		if(authCode == 'S0001')
		{
			if(centerCode == 4 || centerCode == 5)
			{
				$("#nav_1_11").hide();
			}
			else
			{
				$("#nav_1_11").show();
			}
		} else {
			$("#nav_1_11").hide();
		}
		*/
	}
	else if(authCode == 'S0004' || authCode == 'S0005' || authCode == 'S0006'){ // 센터장 매니저 SV
		var str_html = '';
		str_html += '<li><a id="center_1" class="dropdown-item" href="#" onclick="select_center(1);">TCK</a></li>';
		str_html += '<li><a id="center_2" class="dropdown-item" href="#" onclick="select_center(2);">유베이스</a></li>';
		//str_html += '<li><a id="center_3" class="dropdown-item" href="#" onclick="select_center(3);">메타넷</a></li>';
		str_html += '<li><a id="center_6" class="dropdown-item" href="#" onclick="select_center(6);">TCK부산</a></li>';
		//str_html += '<li><a id="center_7" class="dropdown-item" href="#" onclick="select_center(7);">메타넷대구</a></li>';
		str_html += '<li><a id="center_8" class="dropdown-item" href="#" onclick="select_center(8);">유베이스부산</a></li>';
		str_html += '<li><hr class="dropdown-divider"></li>';		
		str_html += '<li><a id="center_4" class="dropdown-item" href="#" onclick="select_center(4);">제휴</a></li>';
		if(centerCode == 1){
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				select_center(0);
			}
		}else if(centerCode == 2){
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				$("#select_center").html(str_html);
				select_center(1);
			}
		}else if(centerCode == 3){
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				$("#select_center").html(str_html);
				select_center(2);
			}
		}else if(centerCode == 4){
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				$("#select_center").html(str_html);
				//select_center(3);
				select_center(1);
			}
		}else if(centerCode == 6 || centerCode == 981){ // 개발, 운영 TCK부산 DBID
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				$("#select_center").html(str_html);
				select_center(6);
			}
		}else if(centerCode == 863 || centerCode == 1121){ // 개발, 운영 메타넷대구 DBID
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				$("#select_center").html(str_html);
				//select_center(7);
				select_center(1);
			}
		}else if(centerCode == 1203 || centerCode == 1881){ // 개발, 운영 유베이스부산 DBID
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				$("#select_center").html(str_html);
				select_center(8);
			}
		}
		else{
			$(".wgrp1").show();
			$(".wgrp2").hide();
			$(".wgrp3").hide();
			if(first){
				select_center(0);
			}
		}

		//$("#nav_1_11").hide();

		/*if(WallBoard.VoiceBoot.UseYn == "Y")
		{
			if(centerCode == 4 || centerCode == 5)
			{
				$("#nav_1_11").hide();
			}
			else
			{
				$("#nav_1_11").show();
			}
		}
		else
		{
			$("#nav_1_11").hide();
		}*/
	}
	else if(authCode == 'S0007'){ // MD/PD
		$(".wgrp1").hide();
		$(".wgrp2").hide();
		$(".wgrp3").show();
		if(first){
			$("#select_center").html('<li><a id="center_5" class="dropdown-item" href="#" onclick="select_center(5);">MD/PD</a></li>');
			select_center(5);
		}

		$("#nav_1_11").hide();
	}
	else if(authCode == 'S0008'){ // 제휴
		$(".wgrp1").hide();
		$(".wgrp2").show();
		$(".wgrp3").hide();
		if(first){
			$("#select_center").html('<li><a id="center_4" class="dropdown-item" href="#" onclick="select_center(4);">제휴</a></li>');
			select_center(4);
		}

		$("#nav_1_11").hide();
	}
}

function wInitialize(){
	WallBoard.Center = $("#wCompanyCode").val();
	WallBoard.AuthCode = $("#wAuthCode").val();
	WallBoard.UserCd = $("#wUserCd").val();

    WallBoard.Center = 1;
    WallBoard.AuthCode = "S0001";
    WallBoard.UserCd = "kriverds";

	if(WallBoard.Center == 4){ // 제휴
		WallBoard.PageCode = 2;
		setData_W0002();
	} else if(WallBoard.Center == 5){// MD/PD
		WallBoard.PageCode = 3;
		setData_W0003();
	} else{
		WallBoard.PageCode = 1;
		setData_W0001();
	}
	//먼저 실행되야함
	getCVoiceBootUseYn();

	wInitNav(WallBoard.AuthCode,WallBoard.Center,true,WallBoard.UserCd);

	getThreshold();
	getRollingSec();
	
	getCVoiceBoot();

	total_chart();
	acdperlogin_chart();
	ordercs_chart();
	agent_chart(1);

	/*setInterval(function(){
		setData();
	}, 5000);*/

	view_board(WallBoard.PageCode,1);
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
		success: function(res){
			if(res.list.length > 0){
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

/**
 * 보이스봇 vdn 번호를 가져온다
**/
function getCVoiceBoot(){
	var param = {};
	$.ajax({
		type: "POST",
		url: "/wallboard/selectCVoiceBoot",
		data: JSON.stringify(param),
		contentType: "application/json",
		success: function(res){
			if(res.list.length > 0){
				WallBoard.VoiceBoot.Vdn = res.list[0].data1;
			}
		}
	});
}

/**
 * 보이스봇조회 가능한지 확인한다
**/
function getCVoiceBootUseYn(){
	var param = {};
	$.ajax({
		type: "POST",
		url: "/wallboard/selectCVoiceBootUseYn",
		data: JSON.stringify(param),
		async: false,
		contentType: "application/json",
		success: function(res){
			if(res.list.length > 0){
				WallBoard.VoiceBoot.UseYn = "Y";
			}
		}
	});
}

function setData(){
	if(WallBoard.Center == 4){ // 제휴
		WallBoard.PageCode = 2;
		setData_W0002();
	} else if(WallBoard.Center == 5){// MD/PD
		WallBoard.PageCode = 3;
		setData_W0003();
	} else{
		WallBoard.PageCode = 1;
		setData_W0001();
	}
}
/**
 * 화면에 맞는 데이터 조회
**/
function setData_W0001(){

	if(WallBoard.Rolling.Index == 1){
		getDB_W0001.CAG();
		getDB_W0001.CSK();
		getDB_W0001.CSKOnAcd();
		setTimeout(function(){
			setPage_W0001.P1();
			viewPage_W0001.P1();
		}, 200);
	}
	else if(WallBoard.Rolling.Index == 2){
		getDB_W0001.CSK();
		setTimeout(function(){
			setPage_W0001.P2();
			viewPage_W0001.P2();
		}, 200);
	}
	else if(WallBoard.Rolling.Index == 3){
		getDB_W0001.CSK();
		setTimeout(function(){
			setPage_W0001.P3();
			viewPage_W0001.P3();
		}, 200);
	}
	else if(WallBoard.Rolling.Index == 4){
		getDB_W0001.CSK();
		setTimeout(function(){
			setPage_W0001.P4()
			viewPage_W0001.P4();
		}, 200);
	}
	else if(WallBoard.Rolling.Index == 5){
		getDB_W0001.CIVR();
		setTimeout(function(){
			setPage_W0001.P5();
			viewPage_W0001.P5();
		}, 200);
	}
	else if(WallBoard.Rolling.Index == 6){
		getDB_W0001.CIVR();
		setTimeout(function(){
			setPage_W0001.P6();
			viewPage_W0001.P6();
		}, 200);
	}
	else if(WallBoard.Rolling.Index == 7){
		getDB_W0001.CSKMin();
		setTimeout(function(){
			setPage_W0001.P7();
			viewPage_W0001.P7();
		}, 1000); // Min 조회가 오래걸려서 1초로 설정
	}
	else if(WallBoard.Rolling.Index == 8){
		getDB_W0001.CSKMin();
		getDB_W0001.AcdperLogin();
		setTimeout(function(){
			setPage_W0001.P8();
			viewPage_W0001.P8();
		}, 1000);
	}
	else if(WallBoard.Rolling.Index == 9){
		getDB_W0001.OrderCS();
		setTimeout(function(){
			setPage_W0001.P9();
			viewPage_W0001.P9();
		}, 1000); // Min 조회가 오래걸려서 1초로 설정
	}
	else if(WallBoard.Rolling.Index == 10){
		getDB_W0001.CSK();
		setTimeout(function(){
			setPage_W0001.P10()
			viewPage_W0001.P10();
		}, 200);
	}
	else{
		getDB_W0001.CVB();
		getDB_W0001.CSK();
		setTimeout(function(){
			setPage_W0001.P11()
			viewPage_W0001.P11();
		}, 200);
	}

	time_refresh();
}
function setData_W0002(){

	if(WallBoard.Rolling.Index == 1){
		getDB_W0002.CAG();
		getDB_W0002.CSK();
		getDB_W0002.CSKOnAcd();
		setTimeout(function(){
			setPage_W0002.P1();
			viewPage_W0002.P1();
		}, 200);
	}
	else if(WallBoard.Rolling.Index == 2){
		getDB_W0002.CSK();
		setTimeout(function(){
			setPage_W0002.P2();
			viewPage_W0002.P2();
		}, 200);
	}
	else if(WallBoard.Rolling.Index == 3){
		getDB_W0002.CSK();
		setTimeout(function(){
			setPage_W0002.P3();
			viewPage_W0002.P3();
		}, 200);
	}
	else{
		getDB_W0002.CSK();
		setTimeout(function(){
			setPage_W0002.P4();
			viewPage_W0002.P4();
		}, 200);
	}

	time_refresh();
}
function setData_W0003(){

	if(WallBoard.Rolling.Index == 1){
		getDB_W0003.CSK();
		getDB_W0003.CSKOnAcd();
		setTimeout(function(){
			setPage_W0003.P1();
			viewPage_W0003.P1();
		}, 200);
	}
	else{
		getDB_W0003.CSK();
		setTimeout(function(){
			setPage_W0003.P2();
			viewPage_W0003.P2();
		}, 200);
	}

	time_refresh();
}

/**
 * 데이터 DB조회
**/
var getDB_W0001 = {
		CAG : function(){
			var agentgroup = '';
			if(WallBoard.Center == 0){
				agentgroup = '일반상담사그룹';
			}else if(WallBoard.Center == 1){
				agentgroup = 'T_일반';
			}else if(WallBoard.Center == 2){
				agentgroup = 'U_일반';
			}else if(WallBoard.Center == 3){
				agentgroup = 'M_일반';
			}else if(WallBoard.Center == 4){
				agentgroup = '제휴상담사그룹';
			}else if(WallBoard.Center == 6){
				agentgroup = 'B_일반';
			}else if(WallBoard.Center == 7){
				agentgroup = 'D_일반';
			}else if(WallBoard.Center == 8){
				agentgroup = 'U_B_일반';
			}

			var param = {"agentgroup" : agentgroup};
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCAG",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CAG.List = res.list;
					}
				}
			});
		},
		CSK : function(){
			var skills = '';
			if(WallBoard.Rolling.Index == 1){
				skills = 'CS;전체;주문'; // CS 전체 주문
			}else if(WallBoard.Rolling.Index == 2){
				skills = "전광판_CJHTV;전광판_KT;전광판_LGU;전광판_SKB;전광판_SKY;전광판_대표번호";
			}else if(WallBoard.Rolling.Index == 3){
				skills = "전광판_CATV;전광판_CMB;전광판_Dilive;전광판_HCN;전광판_TBroad;전광판_인터넷매체";
			}else if(WallBoard.Rolling.Index == 4){
				skills = "전광판_모바일;전광판_모바일QC전담;전광판_모바일앱전담;전광판_연동형TV;전광판_협력사전담;전광판_올가홀푸드";
			}else if(WallBoard.Rolling.Index == 10){
				skills = "전광판_YIC_제휴_상담;전광판_8VSB_카탈로그_주문;전광판_마케팅";
			}else{
				skills = "콜봇_주문";
			}
			var param = {"skill" : skills};
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSK",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSK.List = res.list;
					}
				}
			});
		},
		CSKOnAcd : function(){
			var param = {"temp" : ''};
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSKOnAcd",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKOnAcd.List = res.list;
					}
				}
			});
		},
		CSKMin : function(){
			var param = {"today" : getYmd()};
			
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSKMin",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKMin.List = res.list;
					}
				}
			});
		},
		OrderCS : function(){
			var param = {"today" : getYmd()};
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSKMinOrderCS",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.OrderCS.List = res.list;
					}
				}
			});
		},
		AcdperLogin : function(){
			var param = null;
			var agentgroup = '';
			if(WallBoard.Center == 0){
				agentgroup = '일반상담사그룹';
			}else if(WallBoard.Center == 1){
				agentgroup = 'T_일반';
			}else if(WallBoard.Center == 2){
				agentgroup = 'U_일반';
			}else if(WallBoard.Center == 3){
				agentgroup = 'M_일반';
			}else if(WallBoard.Center == 4){
				agentgroup = '제휴상담사그룹';
			}else if(WallBoard.Center == 6){
				agentgroup = 'B_일반';
			}else if(WallBoard.Center == 7){
				agentgroup = 'D_일반';
			}else if(WallBoard.Center == 8){
				agentgroup = 'U_B_일반';
			}

			var param = {"agentgroup" : agentgroup};
			
			param = {"today" : getYmd(), "agentgroup" : agentgroup};
			
			$.ajax({
				type: "POST",
				url: "/wallboard/selectAcdperLogin",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.AcdperLogin.List = res.list;
					}
				}
			});
		},
		CIVR : function(){
			var gubun = '';
			if(WallBoard.Rolling.Index == 5){
				gubun = 'ao';				
			}
			else{
				gubun = 'acr';
			}
			var param = {"gubun" : gubun};
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCIVR",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CIVR.List = res.list;
					}
				}
			});
		},
		CVB : function(){
			var param = {"vdn_num" : WallBoard.VoiceBoot.Vdn};

			$.ajax({
				type: "POST",
				url: "/wallboard/selectCVB",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CVB.List = res.list;
					}
				}
			});
		}
};
var getDB_W0002 = {
		CAG : function(){
			var agentgroup = '제휴상담사그룹';
			var param = {"agentgroup" : agentgroup};
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCAG",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CAG.List = res.list;
					}
				}
			});
		},
		CSK : function(){
			var skills = '';
			if(WallBoard.Rolling.Index == 1){
				skills = "제휴";
			}else if(WallBoard.Rolling.Index == 2){
				skills = "전광판_G마켓;전광판_11번가;전광판_옥션;전광판_쿠팡;전광판_SSG;전광판_티몬";
			}else if(WallBoard.Rolling.Index == 3){
				skills = "전광판_위메프;전광판_인터파크;전광판_AK몰;전광판_네이버스토어;전광판_카카오톡;전광판_하프클럽";
			}else{
				skills = "전광판_롯데ON;전광판_패션플러스;";
			}
			var param = {"skill" : skills};
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSK",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSK.List = res.list;
					}
				}
			});
		},
		CSKOnAcd : function(){
			var param = {"temp" : ''};
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSKOnAcd",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKOnAcd.List = res.list;
					}
				}
			});
		}
};
var getDB_W0003 = {

		CSK : function(){
			var skills = '';
			if(WallBoard.Rolling.Index == 1){
				skills = "주문";
			}else{
				skills = "KT_주문;CJHTV_주문;LGU_주문;SKB_주문;SKY_주문;CMB_주문;Dilive_주문;HCN_주문;전광판_JCN_주문;전광판_KCTV_주문;Tbroad_주문;전광판_금강방송_주문;전광판_서경방송_주문;전광판_아름방송_주문;전광판_에브리온_주문";
			}
			var param = {"skill" :skills};
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSK",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSK.List = res.list;
					}
				}
			});
		},
		CSKOnAcd : function(){
			var param = {"temp" : ''};
			$.ajax({
				type: "POST",
				url: "/wallboard/selectCSKOnAcd",
				data: JSON.stringify(param),
				contentType: "application/json",
				success: function(res){
					if(res.list.length > 0){
						WallBoard.CSKOnAcd.List = res.list;
					}
				}
			});
		}
};

/**
 * 콜센터용 화면 데이터 세팅
**/
var setPage_W0001 = {
	P1 : function(){
		WallBoard.Page.W0001.P1.sk_inqueue_total_l = Number(WallBoard.CSK.List[1].inqueue);

		WallBoard.Page.W0001.P1.sk_inqueue_total_s = Number(WallBoard.CSK.List[1].inqueue);
		WallBoard.Page.W0001.P1.sk_inqueue_1 = Number(WallBoard.CSK.List[2].inqueue);
		WallBoard.Page.W0001.P1.sk_inqueue_2 = Number(WallBoard.CSK.List[0].inqueue);

		WallBoard.Page.W0001.P1.sk_onacd_total = Number(WallBoard.CSKOnAcd.List[0].onacd)+Number(WallBoard.CSKOnAcd.List[2].onacd);
		WallBoard.Page.W0001.P1.sk_onacd_1 = Number(WallBoard.CSKOnAcd.List[2].onacd);
		WallBoard.Page.W0001.P1.sk_onacd_2 = Number(WallBoard.CSKOnAcd.List[0].onacd);

		WallBoard.Page.W0001.P1.sk_callsoffered_total = Number(WallBoard.CSK.List[1].callsoffered);
		WallBoard.Page.W0001.P1.sk_callsoffered_1 = Number(WallBoard.CSK.List[2].callsoffered);
		WallBoard.Page.W0001.P1.sk_callsoffered_2 = Number(WallBoard.CSK.List[0].callsoffered);

		WallBoard.Page.W0001.P1.sk_acdcalls_total = Number(WallBoard.CSK.List[1].acdcalls);
		WallBoard.Page.W0001.P1.sk_acdcalls_1 = Number(WallBoard.CSK.List[2].acdcalls);
		WallBoard.Page.W0001.P1.sk_acdcalls_2 = Number(WallBoard.CSK.List[0].acdcalls);

		if(WallBoard.Page.W0001.P1.sk_callsoffered_total == 0){
			WallBoard.Page.W0001.P1.sk_acdper_total = 0;
		}else{
			WallBoard.Page.W0001.P1.sk_acdper_total = Math.round( (WallBoard.Page.W0001.P1.sk_acdcalls_total / WallBoard.Page.W0001.P1.sk_callsoffered_total)*1000 ) / 10 ;
		}
		if(WallBoard.Page.W0001.P1.sk_callsoffered_1 == 0){
			WallBoard.Page.W0001.P1.sk_acdper_1 = 0;
		}else{
			WallBoard.Page.W0001.P1.sk_acdper_1 = Math.round( (WallBoard.Page.W0001.P1.sk_acdcalls_1 / WallBoard.Page.W0001.P1.sk_callsoffered_1)*1000 ) / 10 ;
		}
		if(WallBoard.Page.W0001.P1.sk_callsoffered_2 == 0){
			WallBoard.Page.W0001.P1.sk_acdper_2 = 0;
		}else{
			WallBoard.Page.W0001.P1.sk_acdper_2 = Math.round( (WallBoard.Page.W0001.P1.sk_acdcalls_2 / WallBoard.Page.W0001.P1.sk_callsoffered_2)*1000 ) / 10 ;
		}

		if(WallBoard.CAG.List[0] != undefined){
			WallBoard.Page.W0001.P1.ag_state[0] = WallBoard.CAG.List[0].available; // 대기 인원
			WallBoard.Page.W0001.P1.ag_state[1] = WallBoard.CAG.List[0].onacd; 	// ACD 통화중 인원
			WallBoard.Page.W0001.P1.ag_state[2] = WallBoard.CAG.List[0].onauxout; // AUX 발신 통화 상태 인원
			WallBoard.Page.W0001.P1.ag_state[3] = WallBoard.CAG.List[0].onacw; // ACW 상태 인원
			WallBoard.Page.W0001.P1.ag_state[4] = WallBoard.CAG.List[0].onaux1; // AUX 상태 - ReasonCode=1
			WallBoard.Page.W0001.P1.ag_state[5] = WallBoard.CAG.List[0].onaux2; // AUX 상태 - ReasonCode=2
			WallBoard.Page.W0001.P1.ag_state[6] = WallBoard.CAG.List[0].onaux3; // AUX 상태 - ReasonCode=3
			WallBoard.Page.W0001.P1.ag_state[7] = WallBoard.CAG.List[0].onaux4; // AUX 상태 - ReasonCode=4
			WallBoard.Page.W0001.P1.ag_state[8] = WallBoard.CAG.List[0].onaux5; // AUX 상태 - ReasonCode=5
			WallBoard.Page.W0001.P1.ag_state[9] = WallBoard.CAG.List[0].onaux6; // AUX 상태 - ReasonCode=6
			WallBoard.Page.W0001.P1.ag_state[10] = WallBoard.CAG.List[0].onaux7; //AUX 상태 - ReasonCode=7

			WallBoard.Page.W0001.P1.ag_staffed = WallBoard.CAG.List[0].staffed; // 로그인 인원
		}
	},
	P2 : function(){
		WallBoard.Page.W0001.P2.sk_inqueue_1 = WallBoard.CSK.List[5].inqueue;
		WallBoard.Page.W0001.P2.sk_inqueue_2 = WallBoard.CSK.List[1].inqueue;
		WallBoard.Page.W0001.P2.sk_inqueue_3 = WallBoard.CSK.List[0].inqueue;
		WallBoard.Page.W0001.P2.sk_inqueue_4 = WallBoard.CSK.List[2].inqueue;
		WallBoard.Page.W0001.P2.sk_inqueue_5 = WallBoard.CSK.List[3].inqueue;
		WallBoard.Page.W0001.P2.sk_inqueue_6 = WallBoard.CSK.List[4].inqueue;

		WallBoard.Page.W0001.P2.sk_callsoffered_1 = WallBoard.CSK.List[5].callsoffered;
		WallBoard.Page.W0001.P2.sk_callsoffered_2 = WallBoard.CSK.List[1].callsoffered;
		WallBoard.Page.W0001.P2.sk_callsoffered_3 = WallBoard.CSK.List[0].callsoffered;
		WallBoard.Page.W0001.P2.sk_callsoffered_4 = WallBoard.CSK.List[2].callsoffered;
		WallBoard.Page.W0001.P2.sk_callsoffered_5 = WallBoard.CSK.List[3].callsoffered;
		WallBoard.Page.W0001.P2.sk_callsoffered_6 = WallBoard.CSK.List[4].callsoffered;

		WallBoard.Page.W0001.P2.sk_acdcalls_1 = WallBoard.CSK.List[5].acdcalls;
		WallBoard.Page.W0001.P2.sk_acdcalls_2 = WallBoard.CSK.List[1].acdcalls;
		WallBoard.Page.W0001.P2.sk_acdcalls_3 = WallBoard.CSK.List[0].acdcalls;
		WallBoard.Page.W0001.P2.sk_acdcalls_4 = WallBoard.CSK.List[2].acdcalls;
		WallBoard.Page.W0001.P2.sk_acdcalls_5 = WallBoard.CSK.List[3].acdcalls;
		WallBoard.Page.W0001.P2.sk_acdcalls_6 = WallBoard.CSK.List[4].acdcalls;

		if(WallBoard.Page.W0001.P2.sk_callsoffered_1 == 0) WallBoard.Page.W0001.P2.sk_acdper_1 = 0;
		else WallBoard.Page.W0001.P2.sk_acdper_1 = Math.round( (WallBoard.Page.W0001.P2.sk_acdcalls_1 / WallBoard.Page.W0001.P2.sk_callsoffered_1)*1000 ) / 10;
		if(WallBoard.Page.W0001.P2.sk_callsoffered_2 == 0) WallBoard.Page.W0001.P2.sk_acdper_2 = 0;
		else WallBoard.Page.W0001.P2.sk_acdper_2 = Math.round( (WallBoard.Page.W0001.P2.sk_acdcalls_2 / WallBoard.Page.W0001.P2.sk_callsoffered_2)*1000 ) / 10;
		if(WallBoard.Page.W0001.P2.sk_callsoffered_3 == 0) WallBoard.Page.W0001.P2.sk_acdper_3 = 0;
		else WallBoard.Page.W0001.P2.sk_acdper_3 = Math.round( (WallBoard.Page.W0001.P2.sk_acdcalls_3 / WallBoard.Page.W0001.P2.sk_callsoffered_3)*1000 ) / 10;
		if(WallBoard.Page.W0001.P2.sk_callsoffered_4 == 0) WallBoard.Page.W0001.P2.sk_acdper_4 = 0;
		else WallBoard.Page.W0001.P2.sk_acdper_4 = Math.round( (WallBoard.Page.W0001.P2.sk_acdcalls_4 / WallBoard.Page.W0001.P2.sk_callsoffered_4)*1000 ) / 10;
		if(WallBoard.Page.W0001.P2.sk_callsoffered_5 == 0) WallBoard.Page.W0001.P2.sk_acdper_5 = 0;
		else WallBoard.Page.W0001.P2.sk_acdper_5 = Math.round( (WallBoard.Page.W0001.P2.sk_acdcalls_5 / WallBoard.Page.W0001.P2.sk_callsoffered_5)*1000 ) / 10;
		if(WallBoard.Page.W0001.P2.sk_callsoffered_6 == 0) WallBoard.Page.W0001.P2.sk_acdper_6 = 0;
		else WallBoard.Page.W0001.P2.sk_acdper_6 = Math.round( (WallBoard.Page.W0001.P2.sk_acdcalls_6 / WallBoard.Page.W0001.P2.sk_callsoffered_6)*1000 ) / 10;
		
	},
	P3 : function(){
		WallBoard.Page.W0001.P3.sk_inqueue_1 = WallBoard.CSK.List[1].inqueue;
		WallBoard.Page.W0001.P3.sk_inqueue_2 = WallBoard.CSK.List[2].inqueue;
		WallBoard.Page.W0001.P3.sk_inqueue_3 = WallBoard.CSK.List[3].inqueue;
		WallBoard.Page.W0001.P3.sk_inqueue_4 = WallBoard.CSK.List[4].inqueue;
		WallBoard.Page.W0001.P3.sk_inqueue_5 = WallBoard.CSK.List[0].inqueue;
		WallBoard.Page.W0001.P3.sk_inqueue_6 = WallBoard.CSK.List[5].inqueue;

		WallBoard.Page.W0001.P3.sk_callsoffered_1 = WallBoard.CSK.List[1].callsoffered;
		WallBoard.Page.W0001.P3.sk_callsoffered_2 = WallBoard.CSK.List[2].callsoffered;
		WallBoard.Page.W0001.P3.sk_callsoffered_3 = WallBoard.CSK.List[3].callsoffered;
		WallBoard.Page.W0001.P3.sk_callsoffered_4 = WallBoard.CSK.List[4].callsoffered;
		WallBoard.Page.W0001.P3.sk_callsoffered_5 = WallBoard.CSK.List[0].callsoffered;
		WallBoard.Page.W0001.P3.sk_callsoffered_6 = WallBoard.CSK.List[5].callsoffered;

		WallBoard.Page.W0001.P3.sk_acdcalls_1 = WallBoard.CSK.List[1].acdcalls;
		WallBoard.Page.W0001.P3.sk_acdcalls_2 = WallBoard.CSK.List[2].acdcalls;
		WallBoard.Page.W0001.P3.sk_acdcalls_3 = WallBoard.CSK.List[3].acdcalls;
		WallBoard.Page.W0001.P3.sk_acdcalls_4 = WallBoard.CSK.List[4].acdcalls;
		WallBoard.Page.W0001.P3.sk_acdcalls_5 = WallBoard.CSK.List[0].acdcalls;
		WallBoard.Page.W0001.P3.sk_acdcalls_6 = WallBoard.CSK.List[5].acdcalls;

		if(WallBoard.Page.W0001.P3.sk_callsoffered_1 == 0) WallBoard.Page.W0001.P3.sk_acdper_1 = 0;
		else WallBoard.Page.W0001.P3.sk_acdper_1 = Math.round( (WallBoard.Page.W0001.P3.sk_acdcalls_1 / WallBoard.Page.W0001.P3.sk_callsoffered_1)*1000 ) / 10;
		if(WallBoard.Page.W0001.P3.sk_callsoffered_2 == 0) WallBoard.Page.W0001.P3.sk_acdper_2 = 0;
		else WallBoard.Page.W0001.P3.sk_acdper_2 = Math.round( (WallBoard.Page.W0001.P3.sk_acdcalls_2 / WallBoard.Page.W0001.P3.sk_callsoffered_2)*1000 ) / 10;
		if(WallBoard.Page.W0001.P3.sk_callsoffered_3 == 0) WallBoard.Page.W0001.P3.sk_acdper_3 = 0;
		else WallBoard.Page.W0001.P3.sk_acdper_3 = Math.round( (WallBoard.Page.W0001.P3.sk_acdcalls_3 / WallBoard.Page.W0001.P3.sk_callsoffered_3)*1000 ) / 10;
		if(WallBoard.Page.W0001.P3.sk_callsoffered_4 == 0) WallBoard.Page.W0001.P3.sk_acdper_4 = 0;
		else WallBoard.Page.W0001.P3.sk_acdper_4 = Math.round( (WallBoard.Page.W0001.P3.sk_acdcalls_4 / WallBoard.Page.W0001.P3.sk_callsoffered_4)*1000 ) / 10;
		if(WallBoard.Page.W0001.P3.sk_callsoffered_5 == 0) WallBoard.Page.W0001.P3.sk_acdper_5 = 0;
		else WallBoard.Page.W0001.P3.sk_acdper_5 = Math.round( (WallBoard.Page.W0001.P3.sk_acdcalls_5 / WallBoard.Page.W0001.P3.sk_callsoffered_5)*1000 ) / 10;
		if(WallBoard.Page.W0001.P3.sk_callsoffered_6 == 0) WallBoard.Page.W0001.P3.sk_acdper_6 = 0;
		else WallBoard.Page.W0001.P3.sk_acdper_6 = Math.round( (WallBoard.Page.W0001.P3.sk_acdcalls_6 / WallBoard.Page.W0001.P3.sk_callsoffered_6)*1000 ) / 10;

	},
	P4 : function(){
		WallBoard.Page.W0001.P4.sk_inqueue_1 = WallBoard.CSK.List[3].inqueue;
		WallBoard.Page.W0001.P4.sk_inqueue_2 = WallBoard.CSK.List[0].inqueue;
		WallBoard.Page.W0001.P4.sk_inqueue_3 = WallBoard.CSK.List[2].inqueue;
		WallBoard.Page.W0001.P4.sk_inqueue_4 = WallBoard.CSK.List[1].inqueue;
		WallBoard.Page.W0001.P4.sk_inqueue_5 = WallBoard.CSK.List[5].inqueue;
		WallBoard.Page.W0001.P4.sk_inqueue_6 = WallBoard.CSK.List[4].inqueue;

		WallBoard.Page.W0001.P4.sk_callsoffered_1 = WallBoard.CSK.List[3].callsoffered;
		WallBoard.Page.W0001.P4.sk_callsoffered_2 = WallBoard.CSK.List[0].callsoffered;
		WallBoard.Page.W0001.P4.sk_callsoffered_3 = WallBoard.CSK.List[2].callsoffered;
		WallBoard.Page.W0001.P4.sk_callsoffered_4 = WallBoard.CSK.List[1].callsoffered;
		WallBoard.Page.W0001.P4.sk_callsoffered_5 = WallBoard.CSK.List[5].callsoffered;
		WallBoard.Page.W0001.P4.sk_callsoffered_6 = WallBoard.CSK.List[4].callsoffered;

		WallBoard.Page.W0001.P4.sk_acdcalls_1 = WallBoard.CSK.List[3].acdcalls;
		WallBoard.Page.W0001.P4.sk_acdcalls_2 = WallBoard.CSK.List[0].acdcalls;
		WallBoard.Page.W0001.P4.sk_acdcalls_3 = WallBoard.CSK.List[2].acdcalls;
		WallBoard.Page.W0001.P4.sk_acdcalls_4 = WallBoard.CSK.List[1].acdcalls;
		WallBoard.Page.W0001.P4.sk_acdcalls_5 = WallBoard.CSK.List[5].acdcalls;
		WallBoard.Page.W0001.P4.sk_acdcalls_6 = WallBoard.CSK.List[4].acdcalls;

		if(WallBoard.Page.W0001.P4.sk_callsoffered_1 == 0) WallBoard.Page.W0001.P4.sk_acdper_1 = 0;
		else WallBoard.Page.W0001.P4.sk_acdper_1 = Math.round( (WallBoard.Page.W0001.P4.sk_acdcalls_1 / WallBoard.Page.W0001.P4.sk_callsoffered_1)*1000 ) / 10;
		if(WallBoard.Page.W0001.P4.sk_callsoffered_2 == 0) WallBoard.Page.W0001.P4.sk_acdper_2 = 0;
		else WallBoard.Page.W0001.P4.sk_acdper_2 = Math.round( (WallBoard.Page.W0001.P4.sk_acdcalls_2 / WallBoard.Page.W0001.P4.sk_callsoffered_2)*1000 ) / 10;
		if(WallBoard.Page.W0001.P4.sk_callsoffered_3 == 0) WallBoard.Page.W0001.P4.sk_acdper_3 = 0;
		else WallBoard.Page.W0001.P4.sk_acdper_3 = Math.round( (WallBoard.Page.W0001.P4.sk_acdcalls_3 / WallBoard.Page.W0001.P4.sk_callsoffered_3)*1000 ) / 10;
		if(WallBoard.Page.W0001.P4.sk_callsoffered_4 == 0) WallBoard.Page.W0001.P4.sk_acdper_4 = 0;
		else WallBoard.Page.W0001.P4.sk_acdper_4 = Math.round( (WallBoard.Page.W0001.P4.sk_acdcalls_4 / WallBoard.Page.W0001.P4.sk_callsoffered_4)*1000 ) / 10;
		if(WallBoard.Page.W0001.P4.sk_callsoffered_5 == 0) WallBoard.Page.W0001.P4.sk_acdper_5 = 0;
		else WallBoard.Page.W0001.P4.sk_acdper_5 = Math.round( (WallBoard.Page.W0001.P4.sk_acdcalls_5 / WallBoard.Page.W0001.P4.sk_callsoffered_5)*1000 ) / 10;
		if(WallBoard.Page.W0001.P4.sk_callsoffered_6 == 0) WallBoard.Page.W0001.P4.sk_acdper_6 = 0;
		else WallBoard.Page.W0001.P4.sk_acdper_6 = Math.round( (WallBoard.Page.W0001.P4.sk_acdcalls_6 / WallBoard.Page.W0001.P4.sk_callsoffered_6)*1000 ) / 10;
	},
	P5 : function(){
		WallBoard.Page.W0001.P5.ao_total_in = WallBoard.CIVR.List[0].itm_cnt;
		WallBoard.Page.W0001.P5.ao_total_orderin = WallBoard.CIVR.List[1].itm_cnt;
		WallBoard.Page.W0001.P5.ao_success = WallBoard.CIVR.List[2].itm_cnt;
		WallBoard.Page.W0001.P5.ao_agent = WallBoard.CIVR.List[3].itm_cnt;
		WallBoard.Page.W0001.P5.ao_abandon = WallBoard.CIVR.List[4].itm_cnt;
		WallBoard.Page.W0001.P5.ao_sms = WallBoard.CIVR.List[5].itm_cnt;
		WallBoard.Page.W0001.P5.ao_soldout = WallBoard.CIVR.List[6].itm_cnt;

		WallBoard.Page.W0001.P5.ao_success_per = WallBoard.CIVR.List[2].itm_rt;
		WallBoard.Page.W0001.P5.ao_agent_per = WallBoard.CIVR.List[3].itm_rt;
		WallBoard.Page.W0001.P5.ao_abandon_per = WallBoard.CIVR.List[4].itm_rt;
		//WallBoard.Page.W0001.P5.ao_sms_per = WallBoard.CIVR.List[5].itm_rt;
		//WallBoard.Page.W0001.P5.ao_soldout_per = WallBoard.CIVR.List[6].itm_rt;
		
	},
	P6 : function(){
		WallBoard.Page.W0001.P6.ac_total_in = WallBoard.CIVR.List[0].itm_cnt;
		WallBoard.Page.W0001.P6.ac_success = WallBoard.CIVR.List[1].itm_cnt;
		WallBoard.Page.W0001.P6.ar_total_in = WallBoard.CIVR.List[2].itm_cnt;
		WallBoard.Page.W0001.P6.ar_success = WallBoard.CIVR.List[3].itm_cnt;
		WallBoard.Page.W0001.P6.acr_agent = WallBoard.CIVR.List[4].itm_cnt;
		
		WallBoard.Page.W0001.P6.ac_success_per = WallBoard.CIVR.List[1].itm_rt;
		WallBoard.Page.W0001.P6.ar_success_per = WallBoard.CIVR.List[3].itm_rt;
		WallBoard.Page.W0001.P6.acr_agent_per = WallBoard.CIVR.List[4].itm_rt;

	},
	P7 : function(){
		WallBoard.Page.W0001.P7.sk_callsoffered_total = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
		WallBoard.Page.W0001.P7.sk_acdcalls_total = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
		WallBoard.Page.W0001.P7.sk_acdper_total = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
		for (var i = 0; i < WallBoard.CSKMin.List.length; i++) {
			var idx = Number(WallBoard.CSKMin.List[i].creation_date.substr(8,2));
			WallBoard.Page.W0001.P7.sk_callsoffered_total[idx] = WallBoard.CSKMin.List[i].callsoffered;
			WallBoard.Page.W0001.P7.sk_acdcalls_total[idx] = WallBoard.CSKMin.List[i].acdcalls;

			if(WallBoard.Page.W0001.P7.sk_callsoffered_total[idx] == 0){
				WallBoard.Page.W0001.P7.sk_acdper_total[idx] = 0;
			}else{
				WallBoard.Page.W0001.P7.sk_acdper_total[idx] = Math.round( (WallBoard.Page.W0001.P7.sk_acdcalls_total[idx] / WallBoard.Page.W0001.P7.sk_callsoffered_total[idx])*1000 ) / 10;
			}
		}
	},
	P8 : function(){
		WallBoard.Page.W0001.P8.sk_callsoffered_total = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
		WallBoard.Page.W0001.P8.sk_acdcalls_total = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
		WallBoard.Page.W0001.P8.sk_acdper_total = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
		WallBoard.Page.W0001.P8.ag_login_curr = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
		for (var i = 0; i < WallBoard.AcdperLogin.List.length; i++) {
			var idx = Number(WallBoard.CSKMin.List[i].creation_date.substr(8,2));
			WallBoard.Page.W0001.P8.sk_callsoffered_total[idx] = WallBoard.CSKMin.List[i].callsoffered;
			WallBoard.Page.W0001.P8.sk_acdcalls_total[idx] = WallBoard.CSKMin.List[i].acdcalls;

			if(WallBoard.Page.W0001.P8.sk_callsoffered_total[idx] == 0){
				WallBoard.Page.W0001.P8.sk_acdper_total[idx] = 0;
			}else{
				WallBoard.Page.W0001.P8.sk_acdper_total[idx] = Math.round( (WallBoard.Page.W0001.P8.sk_acdcalls_total[idx] / WallBoard.Page.W0001.P8.sk_callsoffered_total[idx])*1000 ) / 10;
			}
		}
		
		for (var i = 0; i < WallBoard.AcdperLogin.List.length; i++) {
			var idx = Number(WallBoard.AcdperLogin.List[i].creation_date.substr(8,2));
			
			WallBoard.Page.W0001.P8.ag_login_curr[idx] = WallBoard.AcdperLogin.List[i].staffed;
		}
	},
	P9 : function(){
		WallBoard.Page.W0001.P9.order_callsoffered_total = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
		WallBoard.Page.W0001.P9.cs_callsoffered_total = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
		for (var i = 0; i < WallBoard.OrderCS.List.length; i++) {
			var idx = Number(WallBoard.OrderCS.List[i].creation_date.substr(8,2));
			WallBoard.Page.W0001.P9.order_callsoffered_total[idx] = WallBoard.OrderCS.List[i].order_callsoffered;
			WallBoard.Page.W0001.P9.cs_callsoffered_total[idx] = WallBoard.OrderCS.List[i].cs_callsoffered;
		}
	},
	P10 : function(){
		WallBoard.Page.W0001.P10.sk_inqueue_1 = WallBoard.CSK.List[1].inqueue;
		WallBoard.Page.W0001.P10.sk_inqueue_2 = WallBoard.CSK.List[0].inqueue;
		WallBoard.Page.W0001.P10.sk_inqueue_3 = WallBoard.CSK.List[2].inqueue;
		
		WallBoard.Page.W0001.P10.sk_callsoffered_1 = WallBoard.CSK.List[1].callsoffered;
		WallBoard.Page.W0001.P10.sk_callsoffered_2 = WallBoard.CSK.List[0].callsoffered;
		WallBoard.Page.W0001.P10.sk_callsoffered_3 = WallBoard.CSK.List[2].callsoffered;

		WallBoard.Page.W0001.P10.sk_acdcalls_1 = WallBoard.CSK.List[1].acdcalls;
		WallBoard.Page.W0001.P10.sk_acdcalls_2 = WallBoard.CSK.List[0].acdcalls;
		WallBoard.Page.W0001.P10.sk_acdcalls_3 = WallBoard.CSK.List[2].acdcalls;

		if(WallBoard.Page.W0001.P10.sk_callsoffered_1 == 0) WallBoard.Page.W0001.P10.sk_acdper_1 = 0;
		else WallBoard.Page.W0001.P10.sk_acdper_1 = Math.round( (WallBoard.Page.W0001.P10.sk_acdcalls_1 / WallBoard.Page.W0001.P10.sk_callsoffered_1)*1000 ) / 10;		
		if(WallBoard.Page.W0001.P10.sk_callsoffered_2 == 0) WallBoard.Page.W0001.P10.sk_acdper_2 = 0;
		else WallBoard.Page.W0001.P10.sk_acdper_2 = Math.round( (WallBoard.Page.W0001.P10.sk_acdcalls_2 / WallBoard.Page.W0001.P10.sk_callsoffered_2)*1000 ) / 10;
		if(WallBoard.Page.W0001.P10.sk_callsoffered_3 == 0) WallBoard.Page.W0001.P10.sk_acdper_3 = 0;
		else WallBoard.Page.W0001.P10.sk_acdper_3 = Math.round( (WallBoard.Page.W0001.P10.sk_acdcalls_3 / WallBoard.Page.W0001.P10.sk_callsoffered_3)*1000 ) / 10;
	},
	P11 : function(){
		WallBoard.Page.W0001.P11.vb_calls = Number(WallBoard.CVB.List[0].itm_calls);
		WallBoard.Page.W0001.P11.vb_deasang = Number(WallBoard.CVB.List[0].itm_deasang);
		WallBoard.Page.W0001.P11.vb_incalls = Number(WallBoard.CVB.List[0].itm_incalls);
		WallBoard.Page.W0001.P11.vb_errcalls = Number(WallBoard.CVB.List[0].itm_errcalls);
		WallBoard.Page.W0001.P11.vb_anscalls = Number(WallBoard.CVB.List[0].itm_anscalls);
		
		WallBoard.Page.W0001.P11.sk_inqueue = WallBoard.CSK.List[0].inqueue;
		WallBoard.Page.W0001.P11.sk_callsoffered = WallBoard.CSK.List[0].callsoffered;
		WallBoard.Page.W0001.P11.sk_acdcalls = WallBoard.CSK.List[0].acdcalls;

		if(WallBoard.Page.W0001.P11.sk_callsoffered == 0) WallBoard.Page.W0001.P11.sk_acdper = 0;
		else WallBoard.Page.W0001.P11.sk_acdper = Math.round( (WallBoard.Page.W0001.P11.sk_acdcalls / WallBoard.Page.W0001.P11.sk_callsoffered)*1000 ) / 10;
	}
}
var setPage_W0002 = {
		P1 : function(){
			WallBoard.Page.W0002.P1.sk_inqueue_total_l = Number(WallBoard.CSK.List[0].inqueue);

			WallBoard.Page.W0002.P1.sk_inqueue_total_s = Number(WallBoard.CSK.List[0].inqueue);

			WallBoard.Page.W0002.P1.sk_onacd_total = Number(WallBoard.CSKOnAcd.List[1].onacd);

			WallBoard.Page.W0002.P1.sk_callsoffered_total = Number(WallBoard.CSK.List[0].callsoffered);

			WallBoard.Page.W0002.P1.sk_acdcalls_total = Number(WallBoard.CSK.List[0].acdcalls);

			if(WallBoard.Page.W0002.P1.sk_callsoffered_total == 0) WallBoard.Page.W0002.P1.sk_acdper_total = 0;
			else WallBoard.Page.W0002.P1.sk_acdper_total = Math.round( (WallBoard.Page.W0002.P1.sk_acdcalls_total / WallBoard.Page.W0002.P1.sk_callsoffered_total)*1000 ) / 10 ;

			WallBoard.Page.W0002.P1.ag_state[0] = WallBoard.CAG.List[0].available; // 대기 인원
			WallBoard.Page.W0002.P1.ag_state[1] = WallBoard.CAG.List[0].onacd; 	// ACD 통화중 인원
			WallBoard.Page.W0002.P1.ag_state[2] = WallBoard.CAG.List[0].onauxout; // AUX 발신 통화 상태 인원
			WallBoard.Page.W0002.P1.ag_state[3] = WallBoard.CAG.List[0].onacw; // ACW 상태 인원
			WallBoard.Page.W0002.P1.ag_state[4] = Number(WallBoard.CAG.List[0].onaux1); // AUX 상태 - ReasonCode=1
			WallBoard.Page.W0002.P1.ag_state[5] = WallBoard.CAG.List[0].onaux2; // AUX 상태 - ReasonCode=2
			WallBoard.Page.W0002.P1.ag_state[6] = WallBoard.CAG.List[0].onaux3; // AUX 상태 - ReasonCode=3
			WallBoard.Page.W0002.P1.ag_state[7] = WallBoard.CAG.List[0].onaux4; // AUX 상태 - ReasonCode=4
			WallBoard.Page.W0002.P1.ag_state[8] = WallBoard.CAG.List[0].onaux5; // AUX 상태 - ReasonCode=5
			WallBoard.Page.W0002.P1.ag_state[9] = WallBoard.CAG.List[0].onaux6; // AUX 상태 - ReasonCode=6
			WallBoard.Page.W0002.P1.ag_state[10] = WallBoard.CAG.List[0].onaux7; //AUX 상태 - ReasonCode=7

			WallBoard.Page.W0002.P1.ag_staffed = WallBoard.CAG.List[0].staffed; // 로그인 인원
		},
		P2 : function(){
			WallBoard.Page.W0002.P2.sk_inqueue_1 = WallBoard.CSK.List[1].inqueue;
			WallBoard.Page.W0002.P2.sk_inqueue_2 = WallBoard.CSK.List[0].inqueue;
			WallBoard.Page.W0002.P2.sk_inqueue_3 = WallBoard.CSK.List[3].inqueue;
			WallBoard.Page.W0002.P2.sk_inqueue_4 = WallBoard.CSK.List[4].inqueue;
			WallBoard.Page.W0002.P2.sk_inqueue_5 = WallBoard.CSK.List[2].inqueue;
			WallBoard.Page.W0002.P2.sk_inqueue_6 = WallBoard.CSK.List[5].inqueue;

			WallBoard.Page.W0002.P2.sk_callsoffered_1 = WallBoard.CSK.List[1].callsoffered;
			WallBoard.Page.W0002.P2.sk_callsoffered_2 = WallBoard.CSK.List[0].callsoffered;
			WallBoard.Page.W0002.P2.sk_callsoffered_3 = WallBoard.CSK.List[3].callsoffered;
			WallBoard.Page.W0002.P2.sk_callsoffered_4 = WallBoard.CSK.List[4].callsoffered;
			WallBoard.Page.W0002.P2.sk_callsoffered_5 = WallBoard.CSK.List[2].callsoffered;
			WallBoard.Page.W0002.P2.sk_callsoffered_6 = WallBoard.CSK.List[5].callsoffered;

			WallBoard.Page.W0002.P2.sk_acdcalls_1 = WallBoard.CSK.List[1].acdcalls;
			WallBoard.Page.W0002.P2.sk_acdcalls_2 = WallBoard.CSK.List[0].acdcalls;
			WallBoard.Page.W0002.P2.sk_acdcalls_3 = WallBoard.CSK.List[3].acdcalls;
			WallBoard.Page.W0002.P2.sk_acdcalls_4 = WallBoard.CSK.List[4].acdcalls;
			WallBoard.Page.W0002.P2.sk_acdcalls_5 = WallBoard.CSK.List[2].acdcalls;
			WallBoard.Page.W0002.P2.sk_acdcalls_6 = WallBoard.CSK.List[5].acdcalls;


			
			if(WallBoard.Page.W0002.P2.sk_callsoffered_1 == 0) WallBoard.Page.W0002.P2.sk_acdper_1 = 0;
			else WallBoard.Page.W0002.P2.sk_acdper_1 = Math.round( (WallBoard.Page.W0002.P2.sk_acdcalls_1 / WallBoard.Page.W0002.P2.sk_callsoffered_1)*1000 ) / 10;

			if(WallBoard.Page.W0002.P2.sk_callsoffered_2 == 0) WallBoard.Page.W0002.P2.sk_acdper_2 = 0;
			else WallBoard.Page.W0002.P2.sk_acdper_2 = Math.round( (WallBoard.Page.W0002.P2.sk_acdcalls_2 / WallBoard.Page.W0002.P2.sk_callsoffered_2)*1000 ) / 10;

			if(WallBoard.Page.W0002.P2.sk_callsoffered_3 == 0) WallBoard.Page.W0002.P2.sk_acdper_3 = 0;
			else WallBoard.Page.W0002.P2.sk_acdper_3 = Math.round( (WallBoard.Page.W0002.P2.sk_acdcalls_3 / WallBoard.Page.W0002.P2.sk_callsoffered_3)*1000 ) / 10;

			if(WallBoard.Page.W0002.P2.sk_callsoffered_4 == 0) WallBoard.Page.W0002.P2.sk_acdper_4 = 0;
			else WallBoard.Page.W0002.P2.sk_acdper_4 = Math.round( (WallBoard.Page.W0002.P2.sk_acdcalls_4 / WallBoard.Page.W0002.P2.sk_callsoffered_4)*1000 ) / 10;

			if(WallBoard.Page.W0002.P2.sk_callsoffered_5 == 0) WallBoard.Page.W0002.P2.sk_acdper_5 = 0;
			else WallBoard.Page.W0002.P2.sk_acdper_5 = Math.round( (WallBoard.Page.W0002.P2.sk_acdcalls_5 / WallBoard.Page.W0002.P2.sk_callsoffered_5)*1000 ) / 10;

			if(WallBoard.Page.W0002.P2.sk_callsoffered_6 == 0) WallBoard.Page.W0002.P2.sk_acdper_6 = 0;
			else WallBoard.Page.W0002.P2.sk_acdper_6 = Math.round( (WallBoard.Page.W0002.P2.sk_acdcalls_6 / WallBoard.Page.W0002.P2.sk_callsoffered_6)*1000 ) / 10;

		},
		P3 : function(){
			WallBoard.Page.W0002.P3.sk_inqueue_1 = WallBoard.CSK.List[2].inqueue;
			WallBoard.Page.W0002.P3.sk_inqueue_2 = WallBoard.CSK.List[3].inqueue;
			WallBoard.Page.W0002.P3.sk_inqueue_3 = WallBoard.CSK.List[0].inqueue;
			WallBoard.Page.W0002.P3.sk_inqueue_4 = WallBoard.CSK.List[1].inqueue;
			WallBoard.Page.W0002.P3.sk_inqueue_5 = WallBoard.CSK.List[4].inqueue;
			WallBoard.Page.W0002.P3.sk_inqueue_6 = WallBoard.CSK.List[5].inqueue;

			WallBoard.Page.W0002.P3.sk_callsoffered_1 = WallBoard.CSK.List[2].callsoffered;
			WallBoard.Page.W0002.P3.sk_callsoffered_2 = WallBoard.CSK.List[3].callsoffered;
			WallBoard.Page.W0002.P3.sk_callsoffered_3 = WallBoard.CSK.List[0].callsoffered;
			WallBoard.Page.W0002.P3.sk_callsoffered_4 = WallBoard.CSK.List[1].callsoffered;
			WallBoard.Page.W0002.P3.sk_callsoffered_5 = WallBoard.CSK.List[4].callsoffered;
			WallBoard.Page.W0002.P3.sk_callsoffered_6 = WallBoard.CSK.List[5].callsoffered;

			WallBoard.Page.W0002.P3.sk_acdcalls_1 = WallBoard.CSK.List[2].acdcalls;
			WallBoard.Page.W0002.P3.sk_acdcalls_2 = WallBoard.CSK.List[3].acdcalls;
			WallBoard.Page.W0002.P3.sk_acdcalls_3 = WallBoard.CSK.List[0].acdcalls;
			WallBoard.Page.W0002.P3.sk_acdcalls_4 = WallBoard.CSK.List[1].acdcalls;
			WallBoard.Page.W0002.P3.sk_acdcalls_5 = WallBoard.CSK.List[4].acdcalls;
			WallBoard.Page.W0002.P3.sk_acdcalls_6 = WallBoard.CSK.List[5].acdcalls;

			if(WallBoard.Page.W0002.P3.sk_callsoffered_1 == 0) WallBoard.Page.W0002.P3.sk_acdper_1 = 0;
			else WallBoard.Page.W0002.P3.sk_acdper_1 = Math.round( (WallBoard.Page.W0002.P3.sk_acdcalls_1 / WallBoard.Page.W0002.P3.sk_callsoffered_1)*1000 ) / 10;

			if(WallBoard.Page.W0002.P3.sk_callsoffered_2 == 0) WallBoard.Page.W0002.P3.sk_acdper_2 = 0;
			else WallBoard.Page.W0002.P3.sk_acdper_2 = Math.round( (WallBoard.Page.W0002.P3.sk_acdcalls_2 / WallBoard.Page.W0002.P3.sk_callsoffered_2)*1000 ) / 10;

			if(WallBoard.Page.W0002.P3.sk_callsoffered_3 == 0) WallBoard.Page.W0002.P3.sk_acdper_3 = 0;
			else WallBoard.Page.W0002.P3.sk_acdper_3 = Math.round( (WallBoard.Page.W0002.P3.sk_acdcalls_3 / WallBoard.Page.W0002.P3.sk_callsoffered_3)*1000 ) / 10;

			if(WallBoard.Page.W0002.P3.sk_callsoffered_4 == 0) WallBoard.Page.W0002.P3.sk_acdper_4 = 0;
			else WallBoard.Page.W0002.P3.sk_acdper_4 = Math.round( (WallBoard.Page.W0002.P3.sk_acdcalls_4 / WallBoard.Page.W0002.P3.sk_callsoffered_4)*1000 ) / 10;

			if(WallBoard.Page.W0002.P3.sk_callsoffered_5 == 0) WallBoard.Page.W0002.P3.sk_acdper_5 = 0;
			else WallBoard.Page.W0002.P3.sk_acdper_5 = Math.round( (WallBoard.Page.W0002.P3.sk_acdcalls_5 / WallBoard.Page.W0002.P3.sk_callsoffered_5)*1000 ) / 10;

			if(WallBoard.Page.W0002.P3.sk_callsoffered_6 == 0) WallBoard.Page.W0002.P3.sk_acdper_6 = 0;
			else WallBoard.Page.W0002.P3.sk_acdper_6 = Math.round( (WallBoard.Page.W0002.P3.sk_acdcalls_6 / WallBoard.Page.W0002.P3.sk_callsoffered_6)*1000 ) / 10;

		},
		P4 : function(){
			WallBoard.Page.W0002.P4.sk_inqueue_1 = WallBoard.CSK.List[0].inqueue;
			WallBoard.Page.W0002.P4.sk_inqueue_2 = WallBoard.CSK.List[1].inqueue;

			WallBoard.Page.W0002.P4.sk_callsoffered_1 = WallBoard.CSK.List[0].callsoffered;
			WallBoard.Page.W0002.P4.sk_callsoffered_2 = WallBoard.CSK.List[1].callsoffered;

			WallBoard.Page.W0002.P4.sk_acdcalls_1 = WallBoard.CSK.List[0].acdcalls;
			WallBoard.Page.W0002.P4.sk_acdcalls_2 = WallBoard.CSK.List[1].acdcalls;

			if(WallBoard.Page.W0002.P4.sk_callsoffered_1 == 0) WallBoard.Page.W0002.P4.sk_acdper_1 = 0;
			else WallBoard.Page.W0002.P4.sk_acdper_1 = Math.round( (WallBoard.Page.W0002.P4.sk_acdcalls_1 / WallBoard.Page.W0002.P4.sk_callsoffered_1)*1000 ) / 10;
			
			if(WallBoard.Page.W0002.P4.sk_callsoffered_2 == 0) WallBoard.Page.W0002.P4.sk_acdper_2 = 0;
			else WallBoard.Page.W0002.P4.sk_acdper_2 = Math.round( (WallBoard.Page.W0002.P4.sk_acdcalls_2 / WallBoard.Page.W0002.P4.sk_callsoffered_2)*1000 ) / 10;

		}
}
var setPage_W0003 = {
		P1 : function(){
			WallBoard.Page.W0003.P1.sk_inqueue_total = Number(WallBoard.CSK.List[0].inqueue);

			WallBoard.Page.W0003.P1.sk_onacd_total = Number(WallBoard.CSKOnAcd.List[2].onacd);
		},
		P2 : function(){
			WallBoard.Page.W0003.P2.sk_inqueue_1 = Number(WallBoard.CSK.List[4].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_2 = Number(WallBoard.CSK.List[0].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_3 = Number(WallBoard.CSK.List[5].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_4 = Number(WallBoard.CSK.List[6].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_5 = Number(WallBoard.CSK.List[7].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_6 = Number(WallBoard.CSK.List[1].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_7 = Number(WallBoard.CSK.List[2].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_8 = Number(WallBoard.CSK.List[3].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_9 = Number(WallBoard.CSK.List[9].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_10 = Number(WallBoard.CSK.List[10].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_11 = Number(WallBoard.CSK.List[8].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_12 = Number(WallBoard.CSK.List[11].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_13 = Number(WallBoard.CSK.List[12].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_14 = Number(WallBoard.CSK.List[13].inqueue);
			WallBoard.Page.W0003.P2.sk_inqueue_15 = Number(WallBoard.CSK.List[14].inqueue);
		}
}

/**
 * 화면 갱신
**/
var viewPage_W0001 = {
		P1 : function(){
			$("#wgrp1_pg1_sk_inqueue_total_l").text(WallBoard.Page.W0001.P1.sk_inqueue_total_l);

			$("#wgrp1_pg1_sk_inqueue_total_s").text(WallBoard.Page.W0001.P1.sk_inqueue_total_s);
			$("#wgrp1_pg1_sk_inqueue_1").text(WallBoard.Page.W0001.P1.sk_inqueue_1);
			$("#wgrp1_pg1_sk_inqueue_2").text(WallBoard.Page.W0001.P1.sk_inqueue_2);

			$("#wgrp1_pg1_sk_onacd_total").text(WallBoard.Page.W0001.P1.sk_onacd_total);
			$("#wgrp1_pg1_sk_onacd_1").text(WallBoard.Page.W0001.P1.sk_onacd_1);
			$("#wgrp1_pg1_sk_onacd_2").text(WallBoard.Page.W0001.P1.sk_onacd_2);

			$("#wgrp1_pg1_sk_callsoffered_total").text(Number(WallBoard.Page.W0001.P1.sk_callsoffered_total).toLocaleString());
			$("#wgrp1_pg1_sk_callsoffered_1").text(Number(WallBoard.Page.W0001.P1.sk_callsoffered_1).toLocaleString());
			$("#wgrp1_pg1_sk_callsoffered_2").text(Number(WallBoard.Page.W0001.P1.sk_callsoffered_2).toLocaleString());

			$("#wgrp1_pg1_sk_acdcalls_total").text(Number(WallBoard.Page.W0001.P1.sk_acdcalls_total).toLocaleString());
			$("#wgrp1_pg1_sk_acdcalls_1").text(Number(WallBoard.Page.W0001.P1.sk_acdcalls_1).toLocaleString());
			$("#wgrp1_pg1_sk_acdcalls_2").text(Number(WallBoard.Page.W0001.P1.sk_acdcalls_2).toLocaleString());

			$("#wgrp1_pg1_sk_acdper_total").text(WallBoard.Page.W0001.P1.sk_acdper_total+'%');
			$("#wgrp1_pg1_sk_acdper_1").text(WallBoard.Page.W0001.P1.sk_acdper_1+'%');
			$("#wgrp1_pg1_sk_acdper_2").text(WallBoard.Page.W0001.P1.sk_acdper_2+'%');

			$("#wgrp1_pg1_ag_staffed").text(WallBoard.Page.W0001.P1.ag_staffed);

			$("#wgrp1_pg1_ag_wait").text(WallBoard.Page.W0001.P1.ag_state[0]);
			$("#wgrp1_pg1_ag_call").text(WallBoard.Page.W0001.P1.ag_state[1]);
			$("#wgrp1_pg1_ag_ob").text(WallBoard.Page.W0001.P1.ag_state[2]);
			$("#wgrp1_pg1_ag_afterwork").text(WallBoard.Page.W0001.P1.ag_state[3]);
			$("#wgrp1_pg1_ag_otherwork").text(WallBoard.Page.W0001.P1.ag_state[4]);
			$("#wgrp1_pg1_ag_meal").text(WallBoard.Page.W0001.P1.ag_state[5]);
			$("#wgrp1_pg1_ag_rest").text(WallBoard.Page.W0001.P1.ag_state[6]);
			$("#wgrp1_pg1_ag_training").text(WallBoard.Page.W0001.P1.ag_state[7]);
			$("#wgrp1_pg1_ag_admin").text(WallBoard.Page.W0001.P1.ag_state[8]);
			$("#wgrp1_pg1_ag_arsn").text(WallBoard.Page.W0001.P1.ag_state[9]);
			$("#wgrp1_pg1_ag_support").text(WallBoard.Page.W0001.P1.ag_state[10]);

//			if(WallBoard.Page.W0001.P1.sk_inqueue_total_l >= WallBoard.Threshold.W0001.P1.W_Cnt){
//					viewPage_W0001.P1_Interval = setInterval(function(){
//						if($("#wgrp1_pg1_sk_inqueue_total_l").css("color") == 'rgb(18, 22, 29)'){
//							$("#wgrp1_pg1_sk_inqueue_total_l").css("color","#CF1414");
//						}
//						else{
//							$("#wgrp1_pg1_sk_inqueue_total_l").css("color",'rgb(18, 22, 29)');
//						}
//					},300);
//				}
//			}else{
//				clearInterval(viewPage_W0001.P1_Interval);
//				viewPage_W0001.P1_Interval = null;
//				setTimeout(function(){
//					$("#wgrp1_pg1_sk_inqueue_total_l").css("color","#22D3EE");
//				},300);
//			}

			if(WallBoard.Page.W0001.P1.sk_inqueue_total_l >= WallBoard.Threshold.W0001.P1.W_Cnt){
			    $("#wgrp1_pg1_sk_inqueue_total_l").css("color","rgb(207, 20, 20)");
			}else{
			    $("#wgrp1_pg1_sk_inqueue_total_l").css("color","#22D3EE");
			}
		},
		P1_Interval: null,
		P2 : function(){
			$("#wgrp1_pg2_sk_inqueue_1").text(WallBoard.Page.W0001.P2.sk_inqueue_1);
			$("#wgrp1_pg2_sk_inqueue_2").text(WallBoard.Page.W0001.P2.sk_inqueue_2);
			$("#wgrp1_pg2_sk_inqueue_3").text(WallBoard.Page.W0001.P2.sk_inqueue_3);
			$("#wgrp1_pg2_sk_inqueue_4").text(WallBoard.Page.W0001.P2.sk_inqueue_4);
			$("#wgrp1_pg2_sk_inqueue_5").text(WallBoard.Page.W0001.P2.sk_inqueue_5);
			$("#wgrp1_pg2_sk_inqueue_6").text(WallBoard.Page.W0001.P2.sk_inqueue_6);

			$("#wgrp1_pg2_sk_callsoffered_1").text(Number(WallBoard.Page.W0001.P2.sk_callsoffered_1).toLocaleString());
			$("#wgrp1_pg2_sk_callsoffered_2").text(Number(WallBoard.Page.W0001.P2.sk_callsoffered_2).toLocaleString());
			$("#wgrp1_pg2_sk_callsoffered_3").text(Number(WallBoard.Page.W0001.P2.sk_callsoffered_3).toLocaleString());
			$("#wgrp1_pg2_sk_callsoffered_4").text(Number(WallBoard.Page.W0001.P2.sk_callsoffered_4).toLocaleString());
			$("#wgrp1_pg2_sk_callsoffered_5").text(Number(WallBoard.Page.W0001.P2.sk_callsoffered_5).toLocaleString());
			$("#wgrp1_pg2_sk_callsoffered_6").text(Number(WallBoard.Page.W0001.P2.sk_callsoffered_6).toLocaleString());

			$("#wgrp1_pg2_sk_acdcalls_1").text(Number(WallBoard.Page.W0001.P2.sk_acdcalls_1).toLocaleString());
			$("#wgrp1_pg2_sk_acdcalls_2").text(Number(WallBoard.Page.W0001.P2.sk_acdcalls_2).toLocaleString());
			$("#wgrp1_pg2_sk_acdcalls_3").text(Number(WallBoard.Page.W0001.P2.sk_acdcalls_3).toLocaleString());
			$("#wgrp1_pg2_sk_acdcalls_4").text(Number(WallBoard.Page.W0001.P2.sk_acdcalls_4).toLocaleString());
			$("#wgrp1_pg2_sk_acdcalls_5").text(Number(WallBoard.Page.W0001.P2.sk_acdcalls_5).toLocaleString());
			$("#wgrp1_pg2_sk_acdcalls_6").text(Number(WallBoard.Page.W0001.P2.sk_acdcalls_6).toLocaleString());

			$("#wgrp1_pg2_sk_acdper_1").text(WallBoard.Page.W0001.P2.sk_acdper_1+'%');
			$("#wgrp1_pg2_sk_acdper_2").text(WallBoard.Page.W0001.P2.sk_acdper_2+'%');
			$("#wgrp1_pg2_sk_acdper_3").text(WallBoard.Page.W0001.P2.sk_acdper_3+'%');
			$("#wgrp1_pg2_sk_acdper_4").text(WallBoard.Page.W0001.P2.sk_acdper_4+'%');
			$("#wgrp1_pg2_sk_acdper_5").text(WallBoard.Page.W0001.P2.sk_acdper_5+'%');
			$("#wgrp1_pg2_sk_acdper_6").text(WallBoard.Page.W0001.P2.sk_acdper_6+'%');
		},
		P3 : function(){
			$("#wgrp1_pg3_sk_inqueue_1").text(WallBoard.Page.W0001.P3.sk_inqueue_1);
			$("#wgrp1_pg3_sk_inqueue_2").text(WallBoard.Page.W0001.P3.sk_inqueue_2);
			$("#wgrp1_pg3_sk_inqueue_3").text(WallBoard.Page.W0001.P3.sk_inqueue_3);
			$("#wgrp1_pg3_sk_inqueue_4").text(WallBoard.Page.W0001.P3.sk_inqueue_4);
			$("#wgrp1_pg3_sk_inqueue_5").text(WallBoard.Page.W0001.P3.sk_inqueue_5);
			$("#wgrp1_pg3_sk_inqueue_6").text(WallBoard.Page.W0001.P3.sk_inqueue_6);

			$("#wgrp1_pg3_sk_callsoffered_1").text(Number(WallBoard.Page.W0001.P3.sk_callsoffered_1).toLocaleString());
			$("#wgrp1_pg3_sk_callsoffered_2").text(Number(WallBoard.Page.W0001.P3.sk_callsoffered_2).toLocaleString());
			$("#wgrp1_pg3_sk_callsoffered_3").text(Number(WallBoard.Page.W0001.P3.sk_callsoffered_3).toLocaleString());
			$("#wgrp1_pg3_sk_callsoffered_4").text(Number(WallBoard.Page.W0001.P3.sk_callsoffered_4).toLocaleString());
			$("#wgrp1_pg3_sk_callsoffered_5").text(Number(WallBoard.Page.W0001.P3.sk_callsoffered_5).toLocaleString());
			$("#wgrp1_pg3_sk_callsoffered_6").text(Number(WallBoard.Page.W0001.P3.sk_callsoffered_6).toLocaleString());

			$("#wgrp1_pg3_sk_acdcalls_1").text(Number(WallBoard.Page.W0001.P3.sk_acdcalls_1).toLocaleString());
			$("#wgrp1_pg3_sk_acdcalls_2").text(Number(WallBoard.Page.W0001.P3.sk_acdcalls_2).toLocaleString());
			$("#wgrp1_pg3_sk_acdcalls_3").text(Number(WallBoard.Page.W0001.P3.sk_acdcalls_3).toLocaleString());
			$("#wgrp1_pg3_sk_acdcalls_4").text(Number(WallBoard.Page.W0001.P3.sk_acdcalls_4).toLocaleString());
			$("#wgrp1_pg3_sk_acdcalls_5").text(Number(WallBoard.Page.W0001.P3.sk_acdcalls_5).toLocaleString());
			$("#wgrp1_pg3_sk_acdcalls_6").text(Number(WallBoard.Page.W0001.P3.sk_acdcalls_6).toLocaleString());

			$("#wgrp1_pg3_sk_acdper_1").text(WallBoard.Page.W0001.P3.sk_acdper_1+'%');
			$("#wgrp1_pg3_sk_acdper_2").text(WallBoard.Page.W0001.P3.sk_acdper_2+'%');
			$("#wgrp1_pg3_sk_acdper_3").text(WallBoard.Page.W0001.P3.sk_acdper_3+'%');
			$("#wgrp1_pg3_sk_acdper_4").text(WallBoard.Page.W0001.P3.sk_acdper_4+'%');
			$("#wgrp1_pg3_sk_acdper_5").text(WallBoard.Page.W0001.P3.sk_acdper_5+'%');
			$("#wgrp1_pg3_sk_acdper_6").text(WallBoard.Page.W0001.P3.sk_acdper_6+'%');
		},
		P4 : function(){
			$("#wgrp1_pg4_sk_inqueue_1").text(WallBoard.Page.W0001.P4.sk_inqueue_1);
			$("#wgrp1_pg4_sk_inqueue_2").text(WallBoard.Page.W0001.P4.sk_inqueue_2);
			$("#wgrp1_pg4_sk_inqueue_3").text(WallBoard.Page.W0001.P4.sk_inqueue_3);
			$("#wgrp1_pg4_sk_inqueue_4").text(WallBoard.Page.W0001.P4.sk_inqueue_4);
			$("#wgrp1_pg4_sk_inqueue_5").text(WallBoard.Page.W0001.P4.sk_inqueue_5);
			$("#wgrp1_pg4_sk_inqueue_6").text(WallBoard.Page.W0001.P4.sk_inqueue_6);

			$("#wgrp1_pg4_sk_callsoffered_1").text(Number(WallBoard.Page.W0001.P4.sk_callsoffered_1).toLocaleString());
			$("#wgrp1_pg4_sk_callsoffered_2").text(Number(WallBoard.Page.W0001.P4.sk_callsoffered_2).toLocaleString());
			$("#wgrp1_pg4_sk_callsoffered_3").text(Number(WallBoard.Page.W0001.P4.sk_callsoffered_3).toLocaleString());
			$("#wgrp1_pg4_sk_callsoffered_4").text(Number(WallBoard.Page.W0001.P4.sk_callsoffered_4).toLocaleString());
			$("#wgrp1_pg4_sk_callsoffered_5").text(Number(WallBoard.Page.W0001.P4.sk_callsoffered_5).toLocaleString());
			$("#wgrp1_pg4_sk_callsoffered_6").text(Number(WallBoard.Page.W0001.P4.sk_callsoffered_6).toLocaleString());

			$("#wgrp1_pg4_sk_acdcalls_1").text(Number(WallBoard.Page.W0001.P4.sk_acdcalls_1).toLocaleString());
			$("#wgrp1_pg4_sk_acdcalls_2").text(Number(WallBoard.Page.W0001.P4.sk_acdcalls_2).toLocaleString());
			$("#wgrp1_pg4_sk_acdcalls_3").text(Number(WallBoard.Page.W0001.P4.sk_acdcalls_3).toLocaleString());
			$("#wgrp1_pg4_sk_acdcalls_4").text(Number(WallBoard.Page.W0001.P4.sk_acdcalls_4).toLocaleString());
			$("#wgrp1_pg4_sk_acdcalls_5").text(Number(WallBoard.Page.W0001.P4.sk_acdcalls_5).toLocaleString());
			$("#wgrp1_pg4_sk_acdcalls_6").text(Number(WallBoard.Page.W0001.P4.sk_acdcalls_6).toLocaleString());

			$("#wgrp1_pg4_sk_acdper_1").text(WallBoard.Page.W0001.P4.sk_acdper_1+'%');
			$("#wgrp1_pg4_sk_acdper_2").text(WallBoard.Page.W0001.P4.sk_acdper_2+'%');
			$("#wgrp1_pg4_sk_acdper_3").text(WallBoard.Page.W0001.P4.sk_acdper_3+'%');
			$("#wgrp1_pg4_sk_acdper_4").text(WallBoard.Page.W0001.P4.sk_acdper_4+'%');
			$("#wgrp1_pg4_sk_acdper_5").text(WallBoard.Page.W0001.P4.sk_acdper_5+'%');
			$("#wgrp1_pg4_sk_acdper_6").text(WallBoard.Page.W0001.P4.sk_acdper_6+'%');
		},
		P5 : function(){
			$("#wgrp1_pg5_ao_total_in").text(Number(WallBoard.Page.W0001.P5.ao_total_in).toLocaleString());
			$("#wgrp1_pg5_ao_total_orderin").text(Number(WallBoard.Page.W0001.P5.ao_total_orderin).toLocaleString());
			$("#wgrp1_pg5_ao_success").text(Number(WallBoard.Page.W0001.P5.ao_success).toLocaleString());
			$("#wgrp1_pg5_ao_agent").text(Number(WallBoard.Page.W0001.P5.ao_agent).toLocaleString());
			$("#wgrp1_pg5_ao_abandon").text(Number(WallBoard.Page.W0001.P5.ao_abandon).toLocaleString());
			$("#wgrp1_pg5_ao_sms").text(Number(WallBoard.Page.W0001.P5.ao_sms).toLocaleString());
			$("#wgrp1_pg5_ao_soldout").text(Number(WallBoard.Page.W0001.P5.ao_soldout).toLocaleString());
			$("#wgrp1_pg5_ao_ing").text(Number(WallBoard.Page.W0001.P5.ao_ing).toLocaleString());

			$("#wgrp1_pg5_ao_success_per").text(WallBoard.Page.W0001.P5.ao_success_per+'%');
			$("#wgrp1_pg5_ao_agent_per").text(WallBoard.Page.W0001.P5.ao_agent_per+'%');
			$("#wgrp1_pg5_ao_abandon_per").text(WallBoard.Page.W0001.P5.ao_abandon_per+'%');
			//$("#wgrp1_pg5_ao_sms_per").text(WallBoard.Page.W0001.P5.ao_sms_per+'%');
			//$("#wgrp1_pg5_ao_soldout_per").text(WallBoard.Page.W0001.P5.ao_soldout_per+'%');
		},
		P6 : function(){
			$("#wgrp1_pg6_ac_total_in").text(Number(WallBoard.Page.W0001.P6.ac_total_in).toLocaleString());
			$("#wgrp1_pg6_ac_success").text(Number(WallBoard.Page.W0001.P6.ac_success).toLocaleString());
			$("#wgrp1_pg6_ar_total_in").text(Number(WallBoard.Page.W0001.P6.ar_total_in).toLocaleString());
			$("#wgrp1_pg6_ar_success").text(Number(WallBoard.Page.W0001.P6.ar_success).toLocaleString());
			$("#wgrp1_pg6_acr_agent").text(Number(WallBoard.Page.W0001.P6.acr_agent).toLocaleString());

			$("#wgrp1_pg6_ac_success_per").text(WallBoard.Page.W0001.P6.ac_success_per+'%');
			$("#wgrp1_pg6_ar_success_per").text(WallBoard.Page.W0001.P6.ar_success_per+'%');
			$("#wgrp1_pg6_acr_agent_per").text(WallBoard.Page.W0001.P6.acr_agent_per+'%');
		},
		P7 : function(){
			WallBoard.Chart.Total.data.datasets[0].data = WallBoard.Page.W0001.P7.sk_callsoffered_total;
			WallBoard.Chart.Total.data.datasets[1].data = WallBoard.Page.W0001.P7.sk_acdper_total;
			WallBoard.Chart.Total.update();
		},
		P8 : function(){
			WallBoard.Chart.AcdperLogin.data.datasets[0].data = WallBoard.Page.W0001.P8.ag_login_curr;
			WallBoard.Chart.AcdperLogin.data.datasets[1].data = WallBoard.Page.W0001.P8.sk_acdper_total;
			WallBoard.Chart.AcdperLogin.update();
		},
		P9 : function(){
			WallBoard.Chart.OrderCS.data.datasets[1].data = WallBoard.Page.W0001.P9.cs_callsoffered_total;
			WallBoard.Chart.OrderCS.data.datasets[0].data = WallBoard.Page.W0001.P9.order_callsoffered_total;
			WallBoard.Chart.OrderCS.update();
		},
		P10 : function(){
			$("#wgrp1_pg10_sk_inqueue_1").text(WallBoard.Page.W0001.P10.sk_inqueue_1);
			$("#wgrp1_pg10_sk_callsoffered_1").text(Number(WallBoard.Page.W0001.P10.sk_callsoffered_1).toLocaleString());
			$("#wgrp1_pg10_sk_acdcalls_1").text(Number(WallBoard.Page.W0001.P10.sk_acdcalls_1).toLocaleString());
			$("#wgrp1_pg10_sk_acdper_1").text(WallBoard.Page.W0001.P10.sk_acdper_1+'%');
						
			$("#wgrp1_pg10_sk_inqueue_2").text(WallBoard.Page.W0001.P10.sk_inqueue_2);
			$("#wgrp1_pg10_sk_callsoffered_2").text(Number(WallBoard.Page.W0001.P10.sk_callsoffered_2).toLocaleString());
			$("#wgrp1_pg10_sk_acdcalls_2").text(Number(WallBoard.Page.W0001.P10.sk_acdcalls_2).toLocaleString());
			$("#wgrp1_pg10_sk_acdper_2").text(WallBoard.Page.W0001.P10.sk_acdper_2+'%');
			
			$("#wgrp1_pg10_sk_inqueue_3").text(WallBoard.Page.W0001.P10.sk_inqueue_3);
			$("#wgrp1_pg10_sk_callsoffered_3").text(Number(WallBoard.Page.W0001.P10.sk_callsoffered_3).toLocaleString());
			$("#wgrp1_pg10_sk_acdcalls_3").text(Number(WallBoard.Page.W0001.P10.sk_acdcalls_3).toLocaleString());
			$("#wgrp1_pg10_sk_acdper_3").text(WallBoard.Page.W0001.P10.sk_acdper_3+'%');
		},
		P11 : function(){
			$("#wgrp1_pg11_vb_calls").text(Number(WallBoard.Page.W0001.P11.vb_calls).toLocaleString());
			$("#wgrp1_pg11_vb_deasang").text(Number(WallBoard.Page.W0001.P11.vb_deasang).toLocaleString());

			$("#wgrp1_pg11_vb_incalls").text(Number(WallBoard.Page.W0001.P11.vb_incalls).toLocaleString());
			$("#wgrp1_pg11_vb_errcalls").text(Number(WallBoard.Page.W0001.P11.vb_errcalls).toLocaleString());
			$("#wgrp1_pg11_vb_anscalls").text(Number(WallBoard.Page.W0001.P11.vb_anscalls).toLocaleString());

			$("#wgrp1_pg11_sk_inqueue").text(WallBoard.Page.W0001.P11.sk_inqueue);
			$("#wgrp1_pg11_sk_callsoffered").text(Number(WallBoard.Page.W0001.P11.sk_callsoffered).toLocaleString());
			$("#wgrp1_pg11_sk_acdcalls").text(Number(WallBoard.Page.W0001.P11.sk_acdcalls).toLocaleString());
			$("#wgrp1_pg11_sk_acdper").text(WallBoard.Page.W0001.P11.sk_acdper+'%');
		},
}
var viewPage_W0002 = {
		P1 : function(){
			$("#wgrp2_pg1_sk_inqueue_total_l").text(WallBoard.Page.W0002.P1.sk_inqueue_total_l);

			$("#wgrp2_pg1_sk_inqueue_total_s").text(WallBoard.Page.W0002.P1.sk_inqueue_total_s);

			$("#wgrp2_pg1_sk_onacd_total").text(WallBoard.Page.W0002.P1.sk_onacd_total);

			$("#wgrp2_pg1_sk_callsoffered_total").text(Number(WallBoard.Page.W0002.P1.sk_callsoffered_total).toLocaleString());

			$("#wgrp2_pg1_sk_acdcalls_total").text(Number(WallBoard.Page.W0002.P1.sk_acdcalls_total).toLocaleString());

			$("#wgrp2_pg1_sk_acdper_total").text(WallBoard.Page.W0002.P1.sk_acdper_total+'%');

            $("#wgrp2_pg1_ag_wait").text(WallBoard.Page.W0002.P1.ag_state[0]);
			$("#wgrp2_pg1_ag_call").text(WallBoard.Page.W0002.P1.ag_state[1]);
			$("#wgrp2_pg1_ag_ob").text(WallBoard.Page.W0002.P1.ag_state[2]);
			$("#wgrp2_pg1_ag_afterwork").text(WallBoard.Page.W0002.P1.ag_state[3]);
			$("#wgrp2_pg1_ag_otherwork").text(WallBoard.Page.W0002.P1.ag_state[4]);
			$("#wgrp2_pg1_ag_meal").text(WallBoard.Page.W0002.P1.ag_state[5]);
			$("#wgrp2_pg1_ag_rest").text(WallBoard.Page.W0002.P1.ag_state[6]);
			$("#wgrp2_pg1_ag_training").text(WallBoard.Page.W0002.P1.ag_state[7]);
			$("#wgrp2_pg1_ag_admin").text(WallBoard.Page.W0002.P1.ag_state[8]);
			$("#wgrp2_pg1_ag_arsn").text(WallBoard.Page.W0002.P1.ag_state[9]);
			$("#wgrp2_pg1_ag_support").text(WallBoard.Page.W0002.P1.ag_state[10]);

			$("#wgrp2_pg1_ag_staffed").text(Number(WallBoard.Page.W0002.P1.ag_staffed).toLocaleString());

			//			if(WallBoard.Page.W0002.P1.sk_inqueue_total_l >= WallBoard.Threshold.W0002.P1.W_Cnt){
//				if(viewPage_W0002.P1_Interval == null){
//					viewPage_W0002.P1_Interval = setInterval(function(){
//						if($("#wgrp2_pg1_sk_inqueue_total_l").css("color") == 'rgb(18, 22, 29)'){
//							$("#wgrp2_pg1_sk_inqueue_total_l").css("color","#CF1414"); // "rgb(207, 20, 20)"
//						}
//						else{
//							$("#wgrp2_pg1_sk_inqueue_total_l").css("color",'rgb(18, 22, 29)'); // "rgb(0, 0, 0)"
//						}
//					},300);
//				}
//			}else{
//				clearInterval(viewPage_W0002.P1_Interval);
//				viewPage_W0002.P1_Interval = null;
//				setTimeout(function(){
//					$("#wgrp2_pg1_sk_inqueue_total_l").css("color","#22D3EE");
//				},300);
//			}

			if(WallBoard.Page.W0002.P1.sk_inqueue_total_l >= WallBoard.Threshold.W0002.P1.W_Cnt){
			    $("#wgrp2_pg1_sk_inqueue_total_l").css("color","rgb(207, 20, 20)");
			}else{
			    $("#wgrp2_pg1_sk_inqueue_total_l").css("color","#22D3EE");
			}
		},
		P1_Interval: null,
		P2 : function(){
			$("#wgrp2_pg2_sk_inqueue_1").text(WallBoard.Page.W0002.P2.sk_inqueue_1);
			$("#wgrp2_pg2_sk_inqueue_2").text(WallBoard.Page.W0002.P2.sk_inqueue_2);
			$("#wgrp2_pg2_sk_inqueue_3").text(WallBoard.Page.W0002.P2.sk_inqueue_3);
			$("#wgrp2_pg2_sk_inqueue_4").text(WallBoard.Page.W0002.P2.sk_inqueue_4);
			$("#wgrp2_pg2_sk_inqueue_5").text(WallBoard.Page.W0002.P2.sk_inqueue_5);
			$("#wgrp2_pg2_sk_inqueue_6").text(WallBoard.Page.W0002.P2.sk_inqueue_6);

			$("#wgrp2_pg2_sk_callsoffered_1").text(Number(WallBoard.Page.W0002.P2.sk_callsoffered_1).toLocaleString());
			$("#wgrp2_pg2_sk_callsoffered_2").text(Number(WallBoard.Page.W0002.P2.sk_callsoffered_2).toLocaleString());
			$("#wgrp2_pg2_sk_callsoffered_3").text(Number(WallBoard.Page.W0002.P2.sk_callsoffered_3).toLocaleString());
			$("#wgrp2_pg2_sk_callsoffered_4").text(Number(WallBoard.Page.W0002.P2.sk_callsoffered_4).toLocaleString());
			$("#wgrp2_pg2_sk_callsoffered_5").text(Number(WallBoard.Page.W0002.P2.sk_callsoffered_5).toLocaleString());
			$("#wgrp2_pg2_sk_callsoffered_6").text(Number(WallBoard.Page.W0002.P2.sk_callsoffered_6).toLocaleString());

			$("#wgrp2_pg2_sk_acdcalls_1").text(Number(WallBoard.Page.W0002.P2.sk_acdcalls_1).toLocaleString());
			$("#wgrp2_pg2_sk_acdcalls_2").text(Number(WallBoard.Page.W0002.P2.sk_acdcalls_2).toLocaleString());
			$("#wgrp2_pg2_sk_acdcalls_3").text(Number(WallBoard.Page.W0002.P2.sk_acdcalls_3).toLocaleString());
			$("#wgrp2_pg2_sk_acdcalls_4").text(Number(WallBoard.Page.W0002.P2.sk_acdcalls_4).toLocaleString());
			$("#wgrp2_pg2_sk_acdcalls_5").text(Number(WallBoard.Page.W0002.P2.sk_acdcalls_5).toLocaleString());
			$("#wgrp2_pg2_sk_acdcalls_6").text(Number(WallBoard.Page.W0002.P2.sk_acdcalls_6).toLocaleString());

			$("#wgrp2_pg2_sk_acdper_1").text(WallBoard.Page.W0002.P2.sk_acdper_1+'%');
			$("#wgrp2_pg2_sk_acdper_2").text(WallBoard.Page.W0002.P2.sk_acdper_2+'%');
			$("#wgrp2_pg2_sk_acdper_3").text(WallBoard.Page.W0002.P2.sk_acdper_3+'%');
			$("#wgrp2_pg2_sk_acdper_4").text(WallBoard.Page.W0002.P2.sk_acdper_4+'%');
			$("#wgrp2_pg2_sk_acdper_5").text(WallBoard.Page.W0002.P2.sk_acdper_5+'%');
			$("#wgrp2_pg2_sk_acdper_6").text(WallBoard.Page.W0002.P2.sk_acdper_6+'%');
		},
		P3 : function(){
			$("#wgrp2_pg3_sk_inqueue_1").text(WallBoard.Page.W0002.P3.sk_inqueue_1);
			$("#wgrp2_pg3_sk_inqueue_2").text(WallBoard.Page.W0002.P3.sk_inqueue_2);
			$("#wgrp2_pg3_sk_inqueue_3").text(WallBoard.Page.W0002.P3.sk_inqueue_3);
			$("#wgrp2_pg3_sk_inqueue_4").text(WallBoard.Page.W0002.P3.sk_inqueue_4);
			$("#wgrp2_pg3_sk_inqueue_5").text(WallBoard.Page.W0002.P3.sk_inqueue_5);
			$("#wgrp2_pg3_sk_inqueue_6").text(WallBoard.Page.W0002.P3.sk_inqueue_6);

			$("#wgrp2_pg3_sk_callsoffered_1").text(Number(WallBoard.Page.W0002.P3.sk_callsoffered_1).toLocaleString());
			$("#wgrp2_pg3_sk_callsoffered_2").text(Number(WallBoard.Page.W0002.P3.sk_callsoffered_2).toLocaleString());
			$("#wgrp2_pg3_sk_callsoffered_3").text(Number(WallBoard.Page.W0002.P3.sk_callsoffered_3).toLocaleString());
			$("#wgrp2_pg3_sk_callsoffered_4").text(Number(WallBoard.Page.W0002.P3.sk_callsoffered_4).toLocaleString());
			$("#wgrp2_pg3_sk_callsoffered_5").text(Number(WallBoard.Page.W0002.P3.sk_callsoffered_5).toLocaleString());
			$("#wgrp2_pg3_sk_callsoffered_6").text(Number(WallBoard.Page.W0002.P3.sk_callsoffered_6).toLocaleString());

			$("#wgrp2_pg3_sk_acdcalls_1").text(Number(WallBoard.Page.W0002.P3.sk_acdcalls_1).toLocaleString());
			$("#wgrp2_pg3_sk_acdcalls_2").text(Number(WallBoard.Page.W0002.P3.sk_acdcalls_2).toLocaleString());
			$("#wgrp2_pg3_sk_acdcalls_3").text(Number(WallBoard.Page.W0002.P3.sk_acdcalls_3).toLocaleString());
			$("#wgrp2_pg3_sk_acdcalls_4").text(Number(WallBoard.Page.W0002.P3.sk_acdcalls_4).toLocaleString());
			$("#wgrp2_pg3_sk_acdcalls_5").text(Number(WallBoard.Page.W0002.P3.sk_acdcalls_5).toLocaleString());
			$("#wgrp2_pg3_sk_acdcalls_6").text(Number(WallBoard.Page.W0002.P3.sk_acdcalls_6).toLocaleString());

			$("#wgrp2_pg3_sk_acdper_1").text(WallBoard.Page.W0002.P3.sk_acdper_1+'%');
			$("#wgrp2_pg3_sk_acdper_2").text(WallBoard.Page.W0002.P3.sk_acdper_2+'%');
			$("#wgrp2_pg3_sk_acdper_3").text(WallBoard.Page.W0002.P3.sk_acdper_3+'%');
			$("#wgrp2_pg3_sk_acdper_4").text(WallBoard.Page.W0002.P3.sk_acdper_4+'%');
			$("#wgrp2_pg3_sk_acdper_5").text(WallBoard.Page.W0002.P3.sk_acdper_5+'%');
			$("#wgrp2_pg3_sk_acdper_6").text(WallBoard.Page.W0002.P3.sk_acdper_6+'%');
		},
		P4 : function(){
			$("#wgrp2_pg4_sk_inqueue_1").text(WallBoard.Page.W0002.P4.sk_inqueue_1);
			$("#wgrp2_pg4_sk_inqueue_2").text(WallBoard.Page.W0002.P4.sk_inqueue_2);

			$("#wgrp2_pg4_sk_callsoffered_1").text(Number(WallBoard.Page.W0002.P4.sk_callsoffered_1).toLocaleString());
			$("#wgrp2_pg4_sk_callsoffered_2").text(Number(WallBoard.Page.W0002.P4.sk_callsoffered_2).toLocaleString());

			$("#wgrp2_pg4_sk_acdcalls_1").text(Number(WallBoard.Page.W0002.P4.sk_acdcalls_1).toLocaleString());
			$("#wgrp2_pg4_sk_acdcalls_2").text(Number(WallBoard.Page.W0002.P4.sk_acdcalls_2).toLocaleString());

			$("#wgrp2_pg4_sk_acdper_1").text(WallBoard.Page.W0002.P4.sk_acdper_1+'%');
			$("#wgrp2_pg4_sk_acdper_2").text(WallBoard.Page.W0002.P4.sk_acdper_2+'%');
		}
}
var viewPage_W0003 = {
		P1 : function(){
			$("#wgrp3_pg1_sk_inqueue_total").text(WallBoard.Page.W0003.P1.sk_inqueue_total);

			if(WallBoard.Page.W0003.P1.sk_inqueue_total >= WallBoard.Threshold.W0003.P1.W_Cnt){
				if(viewPage_W0003.P1_Interval == null){
					viewPage_W0003.P1_Interval = setInterval(function(){
						if($("#wgrp3_pg1_sk_inqueue_total").css("color") == "rgb(18, 22, 29)"){
							$("#wgrp3_pg1_sk_inqueue_total").css("color","#CF1414"); // "rgb(207, 20, 20)"
						}
						else{
							$("#wgrp3_pg1_sk_inqueue_total").css("color","rgb(18, 22, 29)"); // "rgb(0, 0, 0)"
						}
					},300);
				}
			}else{
				clearInterval(viewPage_W0003.P1_Interval);
				viewPage_W0003.P1_Interval = null;
				setTimeout(function(){
					$("#wgrp3_pg1_sk_inqueue_total").css("color","#06B5DB");
				},300);
			}

			$("#wgrp3_pg1_sk_onacd_total").text(WallBoard.Page.W0003.P1.sk_onacd_total);
		},
		P1_Interval: null,
		P2 : function(){
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_1"), WallBoard.Page.W0003.P2.sk_inqueue_1);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_2"), WallBoard.Page.W0003.P2.sk_inqueue_2);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_3"), WallBoard.Page.W0003.P2.sk_inqueue_3);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_4"), WallBoard.Page.W0003.P2.sk_inqueue_4);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_5"), WallBoard.Page.W0003.P2.sk_inqueue_5);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_6"), WallBoard.Page.W0003.P2.sk_inqueue_6);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_7"), WallBoard.Page.W0003.P2.sk_inqueue_7);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_8"), WallBoard.Page.W0003.P2.sk_inqueue_8);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_9"), WallBoard.Page.W0003.P2.sk_inqueue_9);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_10"), WallBoard.Page.W0003.P2.sk_inqueue_10);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_11"), WallBoard.Page.W0003.P2.sk_inqueue_11);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_12"), WallBoard.Page.W0003.P2.sk_inqueue_12);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_13"), WallBoard.Page.W0003.P2.sk_inqueue_13);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_14"), WallBoard.Page.W0003.P2.sk_inqueue_14);
			viewPage_W0003.PutThreshold($("#wgrp3_pg2_sk_inqueue_15"), WallBoard.Page.W0003.P2.sk_inqueue_15);
		},
		PutThreshold : function(obj, value){
			if(value >= WallBoard.Threshold.W0003.P2.W_Cnt){
				obj.css("color", "#CF1414");
			}else{
				obj.css("color", "#06B5DB");
			}
			obj.text(value);
		}
}


/**
 * MD/PD용 임계치를 설정한다.
**/
function setThreshold(){
	for (var i = 0; i < WallBoard.Threshold.List.length; i++) {
		var code = WallBoard.Threshold.List[i].code;
		var data1 = Number(WallBoard.Threshold.List[i].data1);

		if(code.indexOf("3_P1_W_CNT")>-1){
			WallBoard.Threshold.W0003.P1.W_Cnt = data1;
		}else if(code.indexOf("3_P1_C_CNT")>-1){
			WallBoard.Threshold.W0003.P1.C_Cnt = data1;
		}else if(code.indexOf("3_P2_W_CNT")>-1){
			WallBoard.Threshold.W0003.P2.W_Cnt = data1;
		}else if(code.indexOf("1_P1_W_CNT")>-1){
			WallBoard.Threshold.W0001.P1.W_Cnt = data1;
		}else if(code.indexOf("2_P1_W_CNT")>-1){
			WallBoard.Threshold.W0002.P1.W_Cnt = data1;
		}
	}
}

/**
 * 상담원 상태 차트를 그린다.
**/
function agent_chart(num){
	var ctx = $("#wgrp"+num+"_chart_agent");
	WallBoard.Chart.Agent[num] = new Chart(ctx, {
		type:	"bar",
		data:	{
			labels: ["대기","통화","O/B","후처리","타업무","식사","휴식","교육","관리업무","ARSn","지원업무"],
			datasets:[{
				label: "상담원 현황",
				data: [0,0,0,0,0,0,0,0,0,0,0],
				backgroundColor: ["rgba(6, 181, 219, 1)","rgba(71, 154, 114, 1)","rgba(192, 192, 0, 1)","rgba(255, 102, 0, 1)","rgba(212, 18, 18, 1)","rgba(172, 72, 126, 1)","rgba(135, 193, 233, 1)","rgba(193, 159, 138, 1)","rgba(179, 112, 69, 1)","rgba(127, 155, 185, 1)","rgba(136, 123, 124, 1)"],
				borderColor: ["rgba(6, 181, 219, 1)","rgba(71, 154, 114, 1)","rgba(192, 192, 0, 1)","rgba(255, 102, 0, 1)","rgba(212, 18, 18, 1)","rgba(172, 72, 126, 1)","rgba(135, 193, 233, 1)","rgba(193, 159, 138, 1)","rgba(179, 112, 69, 1)","rgba(127, 155, 185, 1)","rgba(136, 123, 124, 1)"],
				datalabels: {
			        align: 'end',
			        anchor: 'end'
				},
			}]
		},
		options:{
			plugins: {
				datalabels: {
			        borderRadius: 4,
			        backgroundColor: function(context) {
			            return context.dataset.backgroundColor;
			        },
			        color: 'white',
			        font: {
			        	weight: 'bold',
			        	size: 15
			        },
			        formatter: Math.round,
			        padding: 6
				}
	    	},
			scales: {
				yAxes: [{
					ticks: {
						beginAtZero:true,
						fontColor : 'rgba(255, 255, 255, 1)',
						fontSize : 15
					},
					gridLines: {
						  color: 'rgba(50,50,50,1)'
					}
				}],
				xAxes: [{
					ticks:{
						fontColor : 'rgba(255, 255, 255, 1)',
						fontSize : 20
					},
//					gridLines:{
//						color: "rgba(87, 152, 23, 1)",
//						lineWidth: 3
//					}
				}]
			},
			legend: {
				//display: false
				labels: {
					padding: 15
				}
			}
		}
	});
}

/**
 * 인입, 응답률 차트를 그린다.
**/
function total_chart(){
	var ctx = $("#chart_total");

	WallBoard.Chart.Total = new Chart(ctx, {
		type: 'bar',
		data: {
			labels: ["00","01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23"],
			datasets: [{
				backgroundColor: 'rgba(255,134,0,1)',
				label : '인입',
				borderColor: 'rgba(255,134,0,1)',
				data: [1000, 900, 800, 700, 600, 700, 800, 700, 900, 1100, 1200, 1300, 800, 700, 1000, 1100, 1200, 1400, 1500, 1300, 1200, 1000, 900, 800],
				datalabels: {
					align: 'end',
					anchor: 'end'
				},
				yAxisID: 'y',
				order: 3
			},
			{
				backgroundColor: 'rgba(255,0,99,1)',
				label : '응대율',
				borderColor: 'rgba(255,0,99,1)',
				data: [98, 85, 83, 95, 77, 91, 88, 94, 96, 82, 79, 87, 93, 89, 97, 84, 81, 90, 95, 92, 86, 78, 83, 91],
				datalabels: {
					align: 'end',
					anchor: 'end'
				},
				type : 'line',
				yAxisID: 'y2',
				order: 1
			}]
	  },
	  options: {
		  plugins: {
			  datalabels: {
				  borderRadius: 4,
				  backgroundColor: function(context) {
					  return context.dataset.backgroundColor;
				  },
				  color: 'white',
				  font: {
					  weight: 'bold',
					  size: 15
				  },
				  formatter: Math.round,
				  padding: 6
			  }
		  },
		  // Core options
		  maintainAspectRatio: false,
		  //aspectRatio: 5 / 3,
		  layout: {
			  padding: {
				  top: 32,
				  right: 16,
				  bottom: 16,
				  left: 8
			  }
		  },
		  elements: {
			  line: {
				  fill: false,
				  tension: 0.4
			  }
		  },
		  scales: {
			  yAxes: [{
				  id: 'y',
				  type: 'linear',
				  position: 'left',
				  ticks: {
					  min: 0,
					  fontColor : 'rgba(255, 255, 255, 1)',
					  fontSize : 15
				  }
			  },
			  {
				  id: 'y2',
				  type: 'linear',
				  position: 'right',
				  ticks: {
					  min: 0,
					  max: 100,
					  fontColor : 'rgba(255, 255, 255, 1)',
					  fontSize : 15
				  },
				  gridLines: {
					  color: 'rgba(50,50,50,1)'
				  }
			  }],
			  xAxes: [{
					ticks:{
						fontColor : 'rgba(255, 255, 255, 1)',
						fontSize : 20
					},
				}]
		  }
	  	}
	});
}

/**
 * 30분 로그인, 응답률 차트를 그린다.
**/
function acdperlogin_chart(){
	var ctx = $("#chart_acdperlogin");

	WallBoard.Chart.AcdperLogin = new Chart(ctx, {
		type: 'bar',
		data: {
			labels: ["00","01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23"],
			datasets: [{
				backgroundColor: 'rgba(3,116,139,1)',
				label : '로그인수',
				borderColor: 'rgba(3,116,139,1)',
				data: [80, 82, 77, 60, 65, 72, 85, 91, 88, 76, 69, 74, 81, 95, 102, 97, 89, 83, 78, 86, 92, 87, 79, 71],
				datalabels: {
					align: 'end',
					anchor: 'end'
				},
				yAxisID: 'y',
				order: 3
			},
			{
				backgroundColor: 'rgba(255,0,99,1)',
				label : '응대율',
				borderColor: 'rgba(255,0,99,1)',
				data: [98, 85, 83, 95, 77, 91, 88, 94, 96, 82, 79, 87, 93, 89, 97, 84, 81, 90, 95, 92, 86, 78, 83, 91],
				datalabels: {
					align: 'end',
					anchor: 'end'
				},
				type : 'line',
				yAxisID: 'y2',
				order: 1
			}]
	  },
	  options: {
		  plugins: {
			  datalabels: {
				  borderRadius: 4,
				  backgroundColor: function(context) {
					  return context.dataset.backgroundColor;
				  },
				  color: 'white',
				  font: {
					  weight: 'bold',
					  size: 15
				  },
				  formatter: Math.round,
				  padding: 6
			  }
		  },
		  // Core options
		  maintainAspectRatio: false,
		  //aspectRatio: 5 / 3,
		  layout: {
			  padding: {
				  top: 32,
				  right: 16,
				  bottom: 16,
				  left: 8
			  }
		  },
		  elements: {
			  line: {
				  fill: false,
				  tension: 0.4
			  }
		  },
		  scales: {
			  yAxes: [{
				  id: 'y',
				  type: 'linear',
				  position: 'left',
				  ticks: {
					  min: 0,
					  fontColor : 'rgba(255, 255, 255, 1)',
					  fontSize : 15
				  }
			  },
			  {
				  id: 'y2',
				  type: 'linear',
				  position: 'right',
				  ticks: {
					  min: 0,
					  max: 100,
					  fontColor : 'rgba(255, 255, 255, 1)',
					  fontSize : 15
				  },
				  gridLines: {
					  color: 'rgba(50,50,50,1)'
				  }
			  }],
			  xAxes: [{
					ticks:{
						fontColor : 'rgba(255, 255, 255, 1)',
						fontSize : 20
					},
				}]
		  }
	  	}
	});
}

/**
 * 주문/CS, 인입호 차트를 그린다.(누적막대)
**/
function ordercs_chart(){
	var ctx = $("#chart_ordercs");

	WallBoard.Chart.OrderCS = new Chart(ctx, {
		type: 'bar',
		data: {
			labels: ["00","01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23"],
			datasets: [{
				backgroundColor: 'rgba(0,128,255,1)',
				label : '주문',
				borderColor: 'rgba(0,128,255,1)',
				data: [800, 700, 600, 700, 500, 470, 520, 430, 390, 410, 350, 330, 300, 280, 310, 250, 230, 210, 190, 170, 150, 130, 110, 90],
				datalabels: {
					align: 'end',
					anchor: 'end'
				},
				yAxisID: 'y',
				order: 3
			},
			{
				backgroundColor: 'rgba(255,128,128,1)',
				label : 'CS',
				borderColor: 'rgba(255,128,128,1)',
				data: [390, 490, 590, 290, 690, 620, 570, 530, 480, 450, 410, 380, 350, 320, 290, 260, 230, 210, 190, 170, 150, 130, 110, 90],
				datalabels: {
					align: 'end',
					anchor: 'end'
				},
				yAxisID: 'y',
				order: 1
			}]
	  },
	  options: {
		  plugins: {
			  datalabels: {
				  borderRadius: 4,
				  backgroundColor: function(context) {
					  return context.dataset.backgroundColor;
				  },
				  color: 'white',
				  font: {
					  weight: 'bold',
					  size: 15
				  },
				  formatter: Math.round,
				  padding: 6
			  }
		  },
		  // Core options
		  maintainAspectRatio: false,
		  //aspectRatio: 5 / 3,
		  layout: {
			  padding: {
				  top: 32,
				  right: 16,
				  bottom: 16,
				  left: 8
			  }
		  },
		  elements: {
			  line: {
				  fill: false,
				  tension: 0.4
			  }
		  },
		  scales: {
			  yAxes: [{
				  id: 'y',
				  type: 'linear',
				  position: 'left',
				  ticks: {
					  min: 0,
					  fontColor : 'rgba(255, 255, 255, 1)',
					  fontSize : 15
				  },			
				  stacked: true
			  }],
			  xAxes: [{
					ticks:{
						fontColor : 'rgba(255, 255, 255, 1)',
						fontSize : 20
					},
					stacked: true
				}]
		  }
	  	}
	});
}

/**
 * 보여줄 화면을 전환한다.
**/
function view_board(code, num){
	time_refresh();
	WallBoard.Rolling.Index = num;
//	setData();

	$(".px-3").hide();
	$("#board_"+code+'_'+num).show();
	toggle_nav(code,num);
}

/**
 * 화면 상단 nav-bar 액티브 상태를 전환.
**/
function toggle_nav(code,num){
	var activedClassName = $(".nav-rolling.active").attr('class');

	$(".nav-rolling.active").attr('class',activedClassName.substr(0,activedClassName.length-7));
	var activingClassName = $("#nav_"+code+"_"+num).attr('class');
	$("#nav_"+code+"_"+num).attr('class', activingClassName+' active');
}

/**
 * 화면을 1 증가시킨다.
**/
function auto_board(){
	var len = $(".nav-rolling.wgrp"+WallBoard.PageCode).length;

	//if(WallBoard.AuthCode != 'S0001')
	if(WallBoard.VoiceBoot.UseYn != "Y")
	{
		len = 10;
	}

	if(WallBoard.Rolling.Index >= len) WallBoard.Rolling.Index = 1;
	else WallBoard.Rolling.Index++;

	view_board(WallBoard.PageCode, WallBoard.Rolling.Index);
}

/**
 * 화면을 자동 롤링한다.
**/
function auto_toggle(){
	if(WallBoard.Rolling.Flag == false){
		auto_board();
//		WallBoard.Rolling.Interval = setInterval(function(){
//			auto_board();
//		}, WallBoard.Rolling.Sec*1000);
//		WallBoard.Rolling.Flag = true;
	}else{
//		clearInterval(WallBoard.Rolling.Interval);
//		WallBoard.Rolling.Flag = false;
		auto_board();
	}
}

/**
 * 화면 상단의 표기 시각을 리프레시 한다.
**/
function time_refresh(){
    $("[data-time='ymdhms']").text(getYmdHis());
    $("[data-time='hms']").text(getHis());
}

/**
 * yyyyMMddHHmmss 형식의 날짜를 반환
**/
function getYmdHis(){
	var d = new Date()
	var year = d.getFullYear();
	var month = d.getMonth()+1;
	var date = d.getDate();
	var hour = d.getHours();
	var min = d.getMinutes();
	var sec = d.getSeconds();
	if(month<10) month = "0"+month;
	if(date<10) date = "0"+date;
	if(hour<10) hour = "0"+hour;
	if(min<10) min = "0"+min;
	if(sec<10) sec = "0"+sec;

	return year+'-'+month+'-'+date+' '+hour+':'+min+':'+sec;
}
function getHis(){
	var d = new Date()
	var hour = d.getHours();
	var min = d.getMinutes();
	var sec = d.getSeconds();
	if(hour<10) hour = "0"+hour;
	if(min<10) min = "0"+min;
	if(sec<10) sec = "0"+sec;

	return hour+':'+min+':'+sec;
}
/**
 * yyyyMMdd 형식의 날짜를 반환
**/
function getYmd(){
	var d = new Date()
	var year = d.getFullYear();
	var month = d.getMonth()+1;
	var date = d.getDate();
	if(month<10) month = "0"+month;
	if(date<10) date = "0"+date;

	return year+''+month+''+date;
}

/**
 * 로그아웃 한다.
**/
function logout(){
	location.href = '/api/logout';
}

/**
 * 센터를 선택한다.
 * 0:전체 1:TCK 2:UBASE 3:METANET 4:제휴 5:MD/PD
**/
function select_center(num){
	var gText = $("#center_"+num)[0].text;
	$("#nav_center").text(gText);
	WallBoard.Center = num;
	setData();

	wInitNav(WallBoard.AuthCode,WallBoard.Center,false,WallBoard.UserCd);
	view_board(WallBoard.PageCode,1);

	if(WallBoard.Center == 4) agent_chart(2); // 제휴 차트가 일그러져서 제휴 눌렀을때 로딩
}

/**
 * 숫자에 콤마를 삽입한다.
**/
function insert_comma(num){
	var upper = 0;
	var lower = 0;
	var iNum = Number(num);

	if(iNum > 999){
		upper = Math.floor(iNum/1000);
		lower = iNum%1000;
		if(lower < 10){
			lower = '00'+lower;
		}else if(lower < 100){
			lower = '0'+lower;
		}
		return upper+','+lower;
	}else{
		return iNum;
	}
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