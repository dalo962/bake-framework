$(document).ready(function(){
   wInitialize();
});

/**
 * @author RiverBST
 * @desc   W쇼핑 전광판 js
 */
var WallBoard = {
		List: {},
		Page: {
			Index: 0,
			P1: {
				arsorder_ing: 0,
				order_call_wait: 0,
				cs_call_wait: 0,
				order_call_answer_rate: "",
				cs_call_answer_rate: "",
				order_call_servicelevel: "",
				arsorder_in: 0,
				order_call_in: 0,
				order_call_answer: 0,
				cs_call_in: 0,
				cs_call_answer: 0,
				order_ag_talk: 0,
				order_ag_acw: 0,
				order_ag_ready: 0,
				order_ag_login: 0,
				cs_ag_talk: 0,
				cs_ag_acw: 0,
				cs_ag_ready: 0,
				cs_ag_login: 0,
			},
			P2: {
				arsorder_ing: 0,
				order_call_wait: 0,
				cs_call_wait: 0,
				order_call_answer_rate: "",
				cs_call_answer_rate: "",
				arsorder_in: 0,
				order_call_in: 0,
				order_call_answer: 0,
				cs_call_in: 0,
				cs_call_answer: 0,
				order_ag_talk: 0,
				order_ag_acw: 0,
				order_ag_ready: 0,
				order_ag_login: 0,
				cs_ag_talk: 0,
				cs_ag_acw: 0,
				cs_ag_ready: 0,
				cs_ag_login: 0,
			},
			P3: {
				arsorder_ing: 0,
				order_call_wait: 0,
				cs_call_wait: 0,
				order_call_answer_rate: "",
				cs_call_answer_rate: "",
				order_call_servicelevel: "",
				arsorder_in: 0,
				order_call_in: 0,
				order_call_answer: 0,
				cs_call_in: 0,
				cs_call_answer: 0,
				order_ag_talk: 0,
				order_ag_acw: 0,
				order_ag_ready: 0,
				order_ag_login: 0,
				cs_ag_talk: 0,
				cs_ag_acw: 0,
				cs_ag_ready: 0,
				cs_ag_login: 0,
				tot_ag_talk: 0,
				tot_ag_acw: 0,
				tot_ag_ready: 0,
				tot_ag_login: 0,
			},
			P4: {
				arsorder_ing: 0,
				order_call_wait: 0,
				cs_call_wait: 0,
				order_call_answer_rate: "",
				cs_call_answer_rate: "",
				arsorder_in: 0,
				order_call_in: 0,
				order_call_answer: 0,
				cs_call_in: 0,
				cs_call_answer: 0,
				order_ag_talk: 0,
				order_ag_acw: 0,
				order_ag_ready: 0,
				order_ag_login: 0,
				cs_ag_talk: 0,
				cs_ag_acw: 0,
				cs_ag_ready: 0,
				cs_ag_login: 0,
				tot_ag_talk: 0,
				tot_ag_acw: 0,
				tot_ag_ready: 0,
				tot_ag_login: 0,
			},
			P5: {
				arsorder_ing: 0,
				order_call_wait: 0,
				cs_call_wait: 0,
				order_call_answer_rate: "",
				cs_call_answer_rate: "",
				order_call_servicelevel: "",
				cs_call_servicelevel: "",
				arsorder_in: 0,
				order_call_in: 0,
				order_call_answer: 0,
				cs_call_in: 0,
				cs_call_answer: 0,
				bucheon_ag_talk: 0,
				bucheon_ag_acw: 0,
				bucheon_ag_ready: 0,
				bucheon_ag_login: 0,
				yeongdeungpo_ag_talk: 0,
				yeongdeungpo_ag_acw: 0,
				yeongdeungpo_ag_ready: 0,
				yeongdeungpo_ag_login: 0,
				tot_ag_talk: 0,
				tot_ag_acw: 0,
				tot_ag_ready: 0,
				tot_ag_login: 0,
			},
			P6: {
				arsorder_ing: 0,
				order_call_wait: 0,
				cs_call_wait: 0,
				order_call_answer_rate: "",
				cs_call_answer_rate: "",
				order_call_servicelevel: "",
				arsorder_in: 0,
				order_call_in: 0,
				order_call_answer: 0,
				cs_call_in: 0,
				cs_call_answer: 0,
				bucheon_ag_talk: 0,
				bucheon_ag_acw: 0,
				bucheon_ag_ready: 0,
				bucheon_ag_login: 0,
				yeongdeungpo_ag_talk: 0,
				yeongdeungpo_ag_acw: 0,
				yeongdeungpo_ag_ready: 0,
				yeongdeungpo_ag_login: 0,
				tot_ag_talk: 0,
				tot_ag_acw: 0,
				tot_ag_ready: 0,
				tot_ag_login: 0,
			},
			P7: {
				order_call_wait: 0,
				order_call_in: 0,
				order_call_answer: 0,
				order_call_abandon: 0,
				order_call_answer_rate: "",
				order_call_servicelevel: "",
				cs_call_wait: 0,
				cs_call_in: 0,
				cs_call_answer: 0,
				cs_call_abandon: 0,
				cs_call_answer_rate: "",
				cs_call_servicelevel: "",
				arsorder_in: 0,
				bucheon_ag_login: 0,
				bucheon_ag_ready: 0,
				bucheon_ag_talk: 0,
				bucheon_ag_acw: 0,
				bucheon_ag_nready: 0,
				yeongdeungpo_ag_talk: 0,
				yeongdeungpo_ag_acw: 0,
				yeongdeungpo_ag_ready: 0,
				yeongdeungpo_ag_login: 0,
				yeongdeungpo_ag_nready: 0,
				tot_ag_talk: 0,
				tot_ag_acw: 0,
				tot_ag_ready: 0,
				tot_ag_login: 0,
				tot_ag_nready: 0,
			},
			P8: {
				order_call_wait: 0,
				order_call_in: 0,
				order_call_answer: 0,
				order_call_abandon: 0,
				order_call_answer_rate: "",
				order_call_servicelevel: "",
				cs_call_wait: 0,
				cs_call_in: 0,
				cs_call_answer: 0,
				cs_call_abandon: 0,
				cs_call_answer_rate: "",
				cs_call_servicelevel: "",
				jh_call_wait: 0,
				jh_call_in: 0,
				jh_call_answer: 0,
				jh_call_abandon: 0,
				jh_call_answer_rate: "",
				arsorder_in: 0,
				bucheon_ag_login: 0,
				bucheon_ag_ready: 0,
				bucheon_ag_talk: 0,
				bucheon_ag_acw: 0,
				bucheon_ag_nready: 0,
				yeongdeungpo_ag_talk: 0,
				yeongdeungpo_ag_acw: 0,
				yeongdeungpo_ag_ready: 0,
				yeongdeungpo_ag_login: 0,
				yeongdeungpo_ag_nready: 0,
				tot_ag_talk: 0,
				tot_ag_acw: 0,
				tot_ag_ready: 0,
				tot_ag_login: 0,
				tot_ag_nready: 0,
				tot_ag_restdeu: 0,
				tot_ag_rec: 0,
				tot_ag_meal: 0,
				tot_ag_bwk: 0,
			},
			P9: {
				order_call_wait: 0,
				order_call_in: 0,
				order_call_answer: 0,
				order_call_abandon: 0,
				order_call_answer_rate: "",
				order_call_servicelevel: "",
				cs_call_wait: 0,
				cs_call_in: 0,
				cs_call_answer: 0,
				cs_call_abandon: 0,
				cs_call_answer_rate: "",
				cs_call_servicelevel: "",
				arsorder_in: 0,
				tot_ag_restdeu: 0,
				tot_ag_rec: 0,
				tot_ag_meal: 0,
				tot_ag_bwk: 0,
			},
		}
};

var WallBoardVARS = {
		List: {},
		Page: {
			Index: 0,
			P1: {
				ALL_ORDER: 0,
				AT_ORDER: 0,
				AG_ORDER: 0,
			},
			P2: {
				ALL_ORDER: 0,
				AT_ORDER: 0,
				AG_ORDER: 0,
			},
			P3: {
				ALL_ORDER: 0,
				AT_ORDER: 0,
				AG_ORDER: 0,
			},
			P4: {
				ALL_ORDER: 0,
				AT_ORDER: 0,
				AG_ORDER: 0,
			},
			P5: {
				ALL_ORDER: 0,
				AT_ORDER: 0,
				AG_ORDER: 0,
			},
			P6: {
				ALL_ORDER: 0,
				AT_ORDER: 0,
				AG_ORDER: 0,
			},
			P7: {
				ALL_ORDER: 0,
				AT_ORDER: 0,
				AG_ORDER: 0,
			},
			P8: {
				ALL_ORDER: 0,
				AT_ORDER: 0,
				AG_ORDER: 0,
			},
			P9: {
				ALL_ORDER: 0,
				AT_ORDER: 0,
				AG_ORDER: 0,
			},
		}
};

function wInitialize(){
	
	view_board(1);

	setInterval(function(){
		getWallboard();
	}, 3000);

	setInterval(time_refresh, 1000);
}

/**
 * 화면에 맞는 데이터 조회
**/
function setData(){
	
	if(WallBoard.Page.Index == 1){
		setPage.P1();
		viewPage.P1();
	}
	else if(WallBoard.Page.Index == 2){
		setPage.P2();
		viewPage.P2();
	}
	else if(WallBoard.Page.Index == 3){
		setPage.P3();
		viewPage.P3();
	}
	else if(WallBoard.Page.Index == 4){
		setPage.P4();
		viewPage.P4();
	}
	else if(WallBoard.Page.Index == 5){
		setPage.P5();
		viewPage.P5();
	}
	else if(WallBoard.Page.Index == 6){
		setPage.P6();
		viewPage.P6();
	}
	else if(WallBoard.Page.Index == 7){
		setPage.P7();
		viewPage.P7();
	}
	else if(WallBoard.Page.Index == 8){
		setPage.P8();
		viewPage.P8();
	}
	else
	{
		setPage.P9();
		viewPage.P9();
	}

	//time_refresh();
}

/**
 * 데이터 조회
**/
function getWallboard(){
	$.ajax({
		type: "GET",
		url: "/wallboard/getWallboard",
		data: "",
		cache : false,
		contentType: "application/json",
		success: function(res){
			WallBoard.List = res;
			//setData();
			
			$.ajax({
				type: "GET",
				url: "/api/maria/vars/VARSSearch",
				data: "",
				contentType: "application/json",
				success: function(res){
					if(res.length == 0 || res == null || res == undefined)
					{
						WallBoardVARS.List = {ALL_ORDER:0, AT_ORDER:0, AG_ORDER:0}
					}
					else
					{
						WallBoardVARS.List = res[0];
					}
					setData();
				},
				fail: function(res){
					WallBoardVARS.List = {ALL_ORDER:0, AT_ORDER:0, AG_ORDER:0}
				}
			});
		}
	});
}



/**
 * 콜센터용 화면 데이터 세팅
**/
var setPage = {
		P1 : function(){
			WallBoard.Page.P1.arsorder_ing = WallBoard.List.arsorder_ing;
			WallBoard.Page.P1.order_call_wait = WallBoard.List.order_call_wait;
			WallBoard.Page.P1.cs_call_wait = WallBoard.List.cs_call_wait;
			WallBoard.Page.P1.order_call_answer_rate = WallBoard.List.order_call_answer_rate;
			WallBoard.Page.P1.cs_call_answer_rate = WallBoard.List.cs_call_answer_rate;
			WallBoard.Page.P1.order_call_servicelevel = WallBoard.List.order_call_servicelevel;
			WallBoard.Page.P1.arsorder_in = WallBoard.List.arsorder_in;
			WallBoard.Page.P1.order_call_in = WallBoard.List.order_call_in;
			WallBoard.Page.P1.order_call_answer = WallBoard.List.order_call_answer;
			WallBoard.Page.P1.cs_call_in = WallBoard.List.cs_call_in;
			WallBoard.Page.P1.cs_call_answer = WallBoard.List.cs_call_answer;
			WallBoard.Page.P1.order_ag_talk = WallBoard.List.order_ag_talk;
			WallBoard.Page.P1.order_ag_acw = WallBoard.List.order_ag_acw;
			WallBoard.Page.P1.order_ag_ready = WallBoard.List.order_ag_ready;
			WallBoard.Page.P1.order_ag_login = WallBoard.List.order_ag_login;
			WallBoard.Page.P1.cs_ag_talk = WallBoard.List.cs_ag_talk;
			WallBoard.Page.P1.cs_ag_acw = WallBoard.List.cs_ag_acw;
			WallBoard.Page.P1.cs_ag_ready = WallBoard.List.cs_ag_ready;
			WallBoard.Page.P1.cs_ag_login = WallBoard.List.cs_ag_login;
			
			WallBoardVARS.Page.P1.ALL_ORDER = WallBoardVARS.List.ALL_ORDER;
			WallBoardVARS.Page.P1.AT_ORDER = WallBoardVARS.List.AT_ORDER;
			WallBoardVARS.Page.P1.AG_ORDER = WallBoardVARS.List.AG_ORDER;
		},
		P2 : function(){
			WallBoard.Page.P2.arsorder_ing = WallBoard.List.arsorder_ing;
			WallBoard.Page.P2.order_call_wait = WallBoard.List.order_call_wait;
			WallBoard.Page.P2.cs_call_wait = WallBoard.List.cs_call_wait;
			WallBoard.Page.P2.order_call_answer_rate = WallBoard.List.order_call_answer_rate;
			WallBoard.Page.P2.cs_call_answer_rate = WallBoard.List.cs_call_answer_rate;
			WallBoard.Page.P2.arsorder_in = WallBoard.List.arsorder_in;
			WallBoard.Page.P2.order_call_in = WallBoard.List.order_call_in;
			WallBoard.Page.P2.order_call_answer = WallBoard.List.order_call_answer;
			WallBoard.Page.P2.cs_call_in = WallBoard.List.cs_call_in;
			WallBoard.Page.P2.cs_call_answer = WallBoard.List.cs_call_answer;
			WallBoard.Page.P2.order_ag_talk = WallBoard.List.order_ag_talk;
			WallBoard.Page.P2.order_ag_acw = WallBoard.List.order_ag_acw;
			WallBoard.Page.P2.order_ag_ready = WallBoard.List.order_ag_ready;
			WallBoard.Page.P2.order_ag_login = WallBoard.List.order_ag_login;
			WallBoard.Page.P2.cs_ag_talk = WallBoard.List.cs_ag_talk;
			WallBoard.Page.P2.cs_ag_acw = WallBoard.List.cs_ag_acw;
			WallBoard.Page.P2.cs_ag_ready = WallBoard.List.cs_ag_ready;
			WallBoard.Page.P2.cs_ag_login = WallBoard.List.cs_ag_login;
		},
		P3 : function(){
			WallBoard.Page.P3.arsorder_ing = WallBoard.List.arsorder_ing;
			WallBoard.Page.P3.order_call_wait = WallBoard.List.order_call_wait;
			WallBoard.Page.P3.cs_call_wait = WallBoard.List.cs_call_wait;
			WallBoard.Page.P3.order_call_answer_rate = WallBoard.List.order_call_answer_rate;
			WallBoard.Page.P3.cs_call_answer_rate = WallBoard.List.cs_call_answer_rate;
			WallBoard.Page.P3.order_call_servicelevel = WallBoard.List.order_call_servicelevel;
			WallBoard.Page.P3.arsorder_in = WallBoard.List.arsorder_in;
			WallBoard.Page.P3.order_call_in = WallBoard.List.order_call_in;
			WallBoard.Page.P3.order_call_answer = WallBoard.List.order_call_answer;
			WallBoard.Page.P3.cs_call_in = WallBoard.List.cs_call_in;
			WallBoard.Page.P3.cs_call_answer = WallBoard.List.cs_call_answer;
			WallBoard.Page.P3.order_ag_talk = WallBoard.List.order_ag_talk;
			WallBoard.Page.P3.order_ag_acw = WallBoard.List.order_ag_acw;
			WallBoard.Page.P3.order_ag_ready = WallBoard.List.order_ag_ready;
			WallBoard.Page.P3.order_ag_login = WallBoard.List.order_ag_login;
			WallBoard.Page.P3.cs_ag_talk = WallBoard.List.cs_ag_talk;
			WallBoard.Page.P3.cs_ag_acw = WallBoard.List.cs_ag_acw;
			WallBoard.Page.P3.cs_ag_ready = WallBoard.List.cs_ag_ready;
			WallBoard.Page.P3.cs_ag_login = WallBoard.List.cs_ag_login;
			WallBoard.Page.P3.tot_ag_talk = WallBoard.List.order_ag_talk + WallBoard.List.cs_ag_talk;
			WallBoard.Page.P3.tot_ag_acw = WallBoard.List.order_ag_acw + WallBoard.List.cs_ag_acw;
			WallBoard.Page.P3.tot_ag_ready = WallBoard.List.order_ag_ready + WallBoard.List.cs_ag_ready;
			WallBoard.Page.P3.tot_ag_login = WallBoard.List.order_ag_login + WallBoard.List.cs_ag_login;
		},
		P4 : function(){
			WallBoard.Page.P4.arsorder_ing = WallBoard.List.arsorder_ing;
			WallBoard.Page.P4.order_call_wait = WallBoard.List.order_call_wait;
			WallBoard.Page.P4.cs_call_wait = WallBoard.List.cs_call_wait;
			WallBoard.Page.P4.order_call_answer_rate = WallBoard.List.order_call_answer_rate;
			WallBoard.Page.P4.cs_call_answer_rate = WallBoard.List.cs_call_answer_rate;
			WallBoard.Page.P4.arsorder_in = WallBoard.List.arsorder_in;
			WallBoard.Page.P4.order_call_in = WallBoard.List.order_call_in;
			WallBoard.Page.P4.order_call_answer = WallBoard.List.order_call_answer;
			WallBoard.Page.P4.cs_call_in = WallBoard.List.cs_call_in;
			WallBoard.Page.P4.cs_call_answer = WallBoard.List.cs_call_answer;
			WallBoard.Page.P4.order_ag_talk = WallBoard.List.order_ag_talk;
			WallBoard.Page.P4.order_ag_acw = WallBoard.List.order_ag_acw;
			WallBoard.Page.P4.order_ag_ready = WallBoard.List.order_ag_ready;
			WallBoard.Page.P4.order_ag_login = WallBoard.List.order_ag_login;
			WallBoard.Page.P4.cs_ag_talk = WallBoard.List.cs_ag_talk;
			WallBoard.Page.P4.cs_ag_acw = WallBoard.List.cs_ag_acw;
			WallBoard.Page.P4.cs_ag_ready = WallBoard.List.cs_ag_ready;
			WallBoard.Page.P4.cs_ag_login = WallBoard.List.cs_ag_login;
			WallBoard.Page.P4.tot_ag_talk = WallBoard.List.order_ag_talk + WallBoard.List.cs_ag_talk;
			WallBoard.Page.P4.tot_ag_acw = WallBoard.List.order_ag_acw + WallBoard.List.cs_ag_acw;
			WallBoard.Page.P4.tot_ag_ready = WallBoard.List.order_ag_ready + WallBoard.List.cs_ag_ready;
			WallBoard.Page.P4.tot_ag_login = WallBoard.List.order_ag_login + WallBoard.List.cs_ag_login;
		},
		P5 : function(){
			WallBoard.Page.P5.arsorder_ing = WallBoard.List.arsorder_ing;
			WallBoard.Page.P5.order_call_wait = WallBoard.List.order_call_wait;
			WallBoard.Page.P5.cs_call_wait = WallBoard.List.cs_call_wait;
			WallBoard.Page.P5.order_call_answer_rate = WallBoard.List.order_call_answer_rate;
			WallBoard.Page.P5.cs_call_answer_rate = WallBoard.List.cs_call_answer_rate;
			WallBoard.Page.P5.order_call_servicelevel = WallBoard.List.order_call_servicelevel;
			WallBoard.Page.P5.cs_call_servicelevel = WallBoard.List.cs_call_servicelevel;
			WallBoard.Page.P5.arsorder_in = WallBoard.List.arsorder_in;
			WallBoard.Page.P5.order_call_in = WallBoard.List.order_call_in;
			WallBoard.Page.P5.order_call_answer = WallBoard.List.order_call_answer;
			WallBoard.Page.P5.cs_call_in = WallBoard.List.cs_call_in;
			WallBoard.Page.P5.cs_call_answer = WallBoard.List.cs_call_answer;
			WallBoard.Page.P5.bucheon_ag_talk = WallBoard.List.bucheon_ag_talk;
			WallBoard.Page.P5.bucheon_ag_acw = WallBoard.List.bucheon_ag_acw;
			WallBoard.Page.P5.bucheon_ag_ready = WallBoard.List.bucheon_ag_ready;
			WallBoard.Page.P5.bucheon_ag_login = WallBoard.List.bucheon_ag_login;
			WallBoard.Page.P5.yeongdeungpo_ag_talk = WallBoard.List.yeongdeungpo_ag_talk;
			WallBoard.Page.P5.yeongdeungpo_ag_acw = WallBoard.List.yeongdeungpo_ag_acw;
			WallBoard.Page.P5.yeongdeungpo_ag_ready = WallBoard.List.yeongdeungpo_ag_ready;
			WallBoard.Page.P5.yeongdeungpo_ag_login = WallBoard.List.yeongdeungpo_ag_login;
			WallBoard.Page.P5.tot_ag_talk = WallBoard.List.bucheon_ag_talk + WallBoard.List.yeongdeungpo_ag_talk;
			WallBoard.Page.P5.tot_ag_acw = WallBoard.List.bucheon_ag_acw + WallBoard.List.yeongdeungpo_ag_acw;
			WallBoard.Page.P5.tot_ag_login = WallBoard.List.bucheon_ag_login + WallBoard.List.yeongdeungpo_ag_login;
			WallBoard.Page.P5.tot_ag_ready = WallBoard.List.bucheon_ag_ready + WallBoard.List.yeongdeungpo_ag_ready;
		},
		P6 : function(){
			WallBoard.Page.P6.arsorder_ing = WallBoard.List.arsorder_ing;
			WallBoard.Page.P6.order_call_wait = WallBoard.List.order_call_wait;
			WallBoard.Page.P6.cs_call_wait = WallBoard.List.cs_call_wait;
			WallBoard.Page.P6.order_call_answer_rate = WallBoard.List.order_call_answer_rate;
			WallBoard.Page.P6.cs_call_answer_rate = WallBoard.List.cs_call_answer_rate;
			WallBoard.Page.P6.order_call_servicelevel = WallBoard.List.order_call_servicelevel;
			WallBoard.Page.P6.arsorder_in = WallBoard.List.arsorder_in;
			WallBoard.Page.P6.order_call_in = WallBoard.List.order_call_in;
			WallBoard.Page.P6.order_call_answer = WallBoard.List.order_call_answer;
			WallBoard.Page.P6.cs_call_in = WallBoard.List.cs_call_in;
			WallBoard.Page.P6.cs_call_answer = WallBoard.List.cs_call_answer;
			WallBoard.Page.P6.bucheon_ag_talk = WallBoard.List.bucheon_ag_talk;
			WallBoard.Page.P6.bucheon_ag_acw = WallBoard.List.bucheon_ag_acw;
			WallBoard.Page.P6.bucheon_ag_ready = WallBoard.List.bucheon_ag_ready;
			WallBoard.Page.P6.bucheon_ag_login = WallBoard.List.bucheon_ag_login;
			WallBoard.Page.P6.yeongdeungpo_ag_talk = WallBoard.List.yeongdeungpo_ag_talk;
			WallBoard.Page.P6.yeongdeungpo_ag_acw = WallBoard.List.yeongdeungpo_ag_acw;
			WallBoard.Page.P6.yeongdeungpo_ag_ready = WallBoard.List.yeongdeungpo_ag_ready;
			WallBoard.Page.P6.yeongdeungpo_ag_login = WallBoard.List.yeongdeungpo_ag_login;
			WallBoard.Page.P6.tot_ag_talk = WallBoard.List.bucheon_ag_talk + WallBoard.List.yeongdeungpo_ag_talk;
			WallBoard.Page.P6.tot_ag_acw = WallBoard.List.bucheon_ag_acw + WallBoard.List.yeongdeungpo_ag_acw;
			WallBoard.Page.P6.tot_ag_login = WallBoard.List.bucheon_ag_login + WallBoard.List.yeongdeungpo_ag_login;
			WallBoard.Page.P6.tot_ag_ready = WallBoard.List.bucheon_ag_ready + WallBoard.List.yeongdeungpo_ag_ready;
		},
		P7 : function(){
			WallBoard.Page.P7.order_call_wait = WallBoard.List.order_call_wait;
			WallBoard.Page.P7.order_call_in = WallBoard.List.order_call_in;
			WallBoard.Page.P7.order_call_answer = WallBoard.List.order_call_answer;
			WallBoard.Page.P7.order_call_abandon = WallBoard.List.order_call_abandon;
			WallBoard.Page.P7.order_call_answer_rate = WallBoard.List.order_call_answer_rate;
			WallBoard.Page.P7.order_call_servicelevel = WallBoard.List.order_call_servicelevel;
			WallBoard.Page.P7.cs_call_wait = WallBoard.List.cs_call_wait;
			WallBoard.Page.P7.cs_call_in = WallBoard.List.cs_call_in;
			WallBoard.Page.P7.cs_call_answer = WallBoard.List.cs_call_answer;
			WallBoard.Page.P7.cs_call_abandon = WallBoard.List.cs_call_abandon;
			WallBoard.Page.P7.cs_call_answer_rate = WallBoard.List.cs_call_answer_rate;
			WallBoard.Page.P7.cs_call_servicelevel = WallBoard.List.cs_call_servicelevel;
			WallBoard.Page.P7.arsorder_in = WallBoard.List.arsorder_in;
			WallBoard.Page.P7.bucheon_ag_login = WallBoard.List.bucheon_ag_login;
			WallBoard.Page.P7.bucheon_ag_ready = WallBoard.List.bucheon_ag_ready;
			WallBoard.Page.P7.bucheon_ag_talk = WallBoard.List.bucheon_ag_talk;
			WallBoard.Page.P7.bucheon_ag_acw = WallBoard.List.bucheon_ag_acw;
			WallBoard.Page.P7.bucheon_ag_nready = WallBoard.List.bucheon_ag_nready - WallBoard.List.bucheon_ag_rest;
			WallBoard.Page.P7.yeongdeungpo_ag_login = WallBoard.List.yeongdeungpo_ag_login;
			WallBoard.Page.P7.yeongdeungpo_ag_ready = WallBoard.List.yeongdeungpo_ag_ready;
			WallBoard.Page.P7.yeongdeungpo_ag_talk = WallBoard.List.yeongdeungpo_ag_talk;
			WallBoard.Page.P7.yeongdeungpo_ag_acw = WallBoard.List.yeongdeungpo_ag_acw;
			WallBoard.Page.P7.yeongdeungpo_ag_nready = WallBoard.List.yeongdeungpo_ag_nready - WallBoard.List.yeongdeungpo_ag_rest
			WallBoard.Page.P7.tot_ag_login = WallBoard.List.bucheon_ag_login + WallBoard.List.yeongdeungpo_ag_login;
			WallBoard.Page.P7.tot_ag_ready = WallBoard.List.bucheon_ag_ready + WallBoard.List.yeongdeungpo_ag_ready;
			WallBoard.Page.P7.tot_ag_talk = WallBoard.List.bucheon_ag_talk + WallBoard.List.yeongdeungpo_ag_talk;
			WallBoard.Page.P7.tot_ag_acw = WallBoard.List.bucheon_ag_acw + WallBoard.List.yeongdeungpo_ag_acw;
			WallBoard.Page.P7.tot_ag_nready = (WallBoard.List.bucheon_ag_nready + WallBoard.List.yeongdeungpo_ag_nready) - (WallBoard.List.bucheon_ag_rest + WallBoard.List.yeongdeungpo_ag_rest);
		},
		P8 : function(){
			WallBoard.Page.P8.order_call_wait = WallBoard.List.order_call_wait;
			WallBoard.Page.P8.order_call_in = WallBoard.List.order_call_in;
			WallBoard.Page.P8.order_call_answer = WallBoard.List.order_call_answer;
			WallBoard.Page.P8.order_call_abandon = WallBoard.List.order_call_abandon;
			WallBoard.Page.P8.order_call_answer_rate = WallBoard.List.order_call_answer_rate;
			WallBoard.Page.P8.order_call_servicelevel = WallBoard.List.order_call_servicelevel;
			WallBoard.Page.P8.cs_call_wait = WallBoard.List.cs_call_wait;
			WallBoard.Page.P8.cs_call_in = WallBoard.List.cs_call_in;
			WallBoard.Page.P8.cs_call_answer = WallBoard.List.cs_call_answer;
			WallBoard.Page.P8.cs_call_abandon = WallBoard.List.cs_call_abandon;
			WallBoard.Page.P8.cs_call_answer_rate = WallBoard.List.cs_call_answer_rate;
			WallBoard.Page.P8.cs_call_servicelevel = WallBoard.List.cs_call_servicelevel;
			WallBoard.Page.P8.jh_call_wait = WallBoard.List.jh_call_wait;
			WallBoard.Page.P8.jh_call_in = WallBoard.List.jh_call_in;
			WallBoard.Page.P8.jh_call_answer = WallBoard.List.jh_call_answer;
			WallBoard.Page.P8.jh_call_abandon = WallBoard.List.jh_call_abandon;
			WallBoard.Page.P8.jh_call_answer_rate = WallBoard.List.jh_call_answer_rate;
			WallBoard.Page.P8.jh_call_servicelevel = WallBoard.List.jh_call_servicelevel;
			WallBoard.Page.P8.arsorder_in = WallBoard.List.arsorder_in;
			WallBoard.Page.P8.bucheon_ag_login = WallBoard.List.bucheon_ag_login;
			WallBoard.Page.P8.bucheon_ag_ready = WallBoard.List.bucheon_ag_ready;
			WallBoard.Page.P8.bucheon_ag_talk = WallBoard.List.bucheon_ag_talk;
			WallBoard.Page.P8.bucheon_ag_acw = WallBoard.List.bucheon_ag_acw;
			WallBoard.Page.P8.bucheon_ag_nready = WallBoard.List.bucheon_ag_nready - WallBoard.List.bucheon_ag_rest;
			WallBoard.Page.P8.yeongdeungpo_ag_login = WallBoard.List.yeongdeungpo_ag_login;
			WallBoard.Page.P8.yeongdeungpo_ag_ready = WallBoard.List.yeongdeungpo_ag_ready;
			WallBoard.Page.P8.yeongdeungpo_ag_talk = WallBoard.List.yeongdeungpo_ag_talk;
			WallBoard.Page.P8.yeongdeungpo_ag_acw = WallBoard.List.yeongdeungpo_ag_acw;
			WallBoard.Page.P8.yeongdeungpo_ag_nready = WallBoard.List.yeongdeungpo_ag_nready - WallBoard.List.yeongdeungpo_ag_rest;
			WallBoard.Page.P8.tot_ag_login = WallBoard.List.bucheon_ag_login + WallBoard.List.yeongdeungpo_ag_login;
			WallBoard.Page.P8.tot_ag_ready = WallBoard.List.bucheon_ag_ready + WallBoard.List.yeongdeungpo_ag_ready;
			WallBoard.Page.P8.tot_ag_talk = WallBoard.List.bucheon_ag_talk + WallBoard.List.yeongdeungpo_ag_talk;
			WallBoard.Page.P8.tot_ag_acw = WallBoard.List.bucheon_ag_acw + WallBoard.List.yeongdeungpo_ag_acw;
			WallBoard.Page.P8.tot_ag_nready = (WallBoard.List.bucheon_ag_nready + WallBoard.List.yeongdeungpo_ag_nready) - (WallBoard.List.bucheon_ag_rest + WallBoard.List.yeongdeungpo_ag_rest);
			WallBoard.Page.P8.tot_ag_restedu = WallBoard.List.bucheon_ag_rest + WallBoard.List.bucheon_ag_edu + WallBoard.List.yeongdeungpo_ag_rest + WallBoard.List.yeongdeungpo_ag_edu;
			WallBoard.Page.P8.tot_ag_rec = WallBoard.List.bucheon_ag_rec + WallBoard.List.yeongdeungpo_ag_rec;
			WallBoard.Page.P8.tot_ag_meal = WallBoard.List.bucheon_ag_meal + WallBoard.List.yeongdeungpo_ag_meal;
			WallBoard.Page.P8.tot_ag_bwk = WallBoard.List.bucheon_ag_bwk + WallBoard.List.yeongdeungpo_ag_bwk;
		},
		P9 : function(){
			WallBoard.Page.P9.order_call_wait = WallBoard.List.order_call_wait;
			WallBoard.Page.P9.order_call_in = WallBoard.List.order_call_in;
			WallBoard.Page.P9.order_call_answer = WallBoard.List.order_call_answer;
			WallBoard.Page.P9.order_call_abandon = WallBoard.List.order_call_abandon;
			WallBoard.Page.P9.order_call_answer_rate = WallBoard.List.order_call_answer_rate;
			WallBoard.Page.P9.order_call_servicelevel = WallBoard.List.order_call_servicelevel;
			WallBoard.Page.P9.cs_call_wait = WallBoard.List.cs_call_wait;
			WallBoard.Page.P9.cs_call_in = WallBoard.List.cs_call_in;
			WallBoard.Page.P9.cs_call_answer = WallBoard.List.cs_call_answer;
			WallBoard.Page.P9.cs_call_abandon = WallBoard.List.cs_call_abandon;
			WallBoard.Page.P9.cs_call_answer_rate = WallBoard.List.cs_call_answer_rate;
			WallBoard.Page.P9.cs_call_servicelevel = WallBoard.List.cs_call_servicelevel;
			WallBoard.Page.P9.arsorder_in = WallBoard.List.arsorder_in;
			WallBoard.Page.P9.tot_ag_restedu = WallBoard.List.bucheon_ag_rest + WallBoard.List.bucheon_ag_edu + WallBoard.List.yeongdeungpo_ag_rest + WallBoard.List.yeongdeungpo_ag_edu;
			WallBoard.Page.P9.tot_ag_rec = WallBoard.List.bucheon_ag_rec + WallBoard.List.yeongdeungpo_ag_rec;
			WallBoard.Page.P9.tot_ag_meal = WallBoard.List.bucheon_ag_meal + WallBoard.List.yeongdeungpo_ag_meal;
			WallBoard.Page.P9.tot_ag_bwk = WallBoard.List.bucheon_ag_bwk + WallBoard.List.yeongdeungpo_ag_bwk;
		}
}

/**
 * 화면 갱신
**/
var viewPage = {
	P1 : function(){
		$("#pg1_arsorder_ing").text(WallBoard.Page.P1.arsorder_ing);
		$("#pg1_order_call_wait").text(WallBoard.Page.P1.order_call_wait);
		$("#pg1_cs_call_wait").text(WallBoard.Page.P1.cs_call_wait);
		$("#pg1_order_call_answer_rate").text(WallBoard.Page.P1.order_call_answer_rate+"%");
		$("#pg1_cs_call_answer_rate").text(WallBoard.Page.P1.cs_call_answer_rate+"%");
		$("#pg1_order_call_servicelevel").text(WallBoard.Page.P1.order_call_servicelevel+"%");
		$("#pg1_arsorder_in").text(WallBoard.Page.P1.arsorder_in);
		$("#pg1_order_call_in").text(WallBoard.Page.P1.order_call_in);
		$("#pg1_order_call_answer").text(WallBoard.Page.P1.order_call_answer);
		$("#pg1_cs_call_in").text(WallBoard.Page.P1.cs_call_in);
		$("#pg1_cs_call_answer").text(WallBoard.Page.P1.cs_call_answer);
		$("#pg1_order_ag_talk").text(WallBoard.Page.P1.order_ag_talk);
		$("#pg1_order_ag_acw").text(WallBoard.Page.P1.order_ag_acw);
		$("#pg1_order_ag_ready").text(WallBoard.Page.P1.order_ag_ready);
		$("#pg1_order_ag_login").text(WallBoard.Page.P1.order_ag_login);
		$("#pg1_cs_ag_talk").text(WallBoard.Page.P1.cs_ag_talk);
		$("#pg1_cs_ag_acw").text(WallBoard.Page.P1.cs_ag_acw);
		$("#pg1_cs_ag_ready").text(WallBoard.Page.P1.cs_ag_ready);
		$("#pg1_cs_ag_login").text(WallBoard.Page.P1.cs_ag_login);
		
		$("#pg1_vars_all_order").text(WallBoardVARS.List.ALL_ORDER);
		$("#pg1_vars_at_order").text(WallBoardVARS.List.AT_ORDER);
	},
	P2 : function(){
		$("#pg2_arsorder_ing").text(WallBoard.Page.P2.arsorder_ing);
		$("#pg2_order_call_wait").text(WallBoard.Page.P2.order_call_wait);
		$("#pg2_cs_call_wait").text(WallBoard.Page.P2.cs_call_wait);
		$("#pg2_order_call_answer_rate").text(WallBoard.Page.P2.order_call_answer_rate+"%");
		$("#pg2_cs_call_answer_rate").text(WallBoard.Page.P2.cs_call_answer_rate+"%");
		$("#pg2_arsorder_in").text(WallBoard.Page.P2.arsorder_in);
		$("#pg2_order_call_in").text(WallBoard.Page.P2.order_call_in);
		$("#pg2_order_call_answer").text(WallBoard.Page.P2.order_call_answer);
		$("#pg2_cs_call_in").text(WallBoard.Page.P2.cs_call_in);
		$("#pg2_cs_call_answer").text(WallBoard.Page.P2.cs_call_answer);
		$("#pg2_order_ag_talk").text(WallBoard.Page.P2.order_ag_talk);
		$("#pg2_order_ag_acw").text(WallBoard.Page.P2.order_ag_acw);
		$("#pg2_order_ag_ready").text(WallBoard.Page.P2.order_ag_ready);
		$("#pg2_order_ag_login").text(WallBoard.Page.P2.order_ag_login);
		$("#pg2_cs_ag_talk").text(WallBoard.Page.P2.cs_ag_talk);
		$("#pg2_cs_ag_acw").text(WallBoard.Page.P2.cs_ag_acw);
		$("#pg2_cs_ag_ready").text(WallBoard.Page.P2.cs_ag_ready);
		$("#pg2_cs_ag_login").text(WallBoard.Page.P2.cs_ag_login);
	},
	P3 : function(){
		$("#pg3_arsorder_ing").text(WallBoard.Page.P3.arsorder_ing);
		$("#pg3_order_call_wait").text(WallBoard.Page.P3.order_call_wait);
		$("#pg3_cs_call_wait").text(WallBoard.Page.P3.cs_call_wait);
		$("#pg3_order_call_answer_rate").text(WallBoard.Page.P3.order_call_answer_rate+"%");
		$("#pg3_cs_call_answer_rate").text(WallBoard.Page.P3.cs_call_answer_rate+"%");
		$("#pg3_order_call_servicelevel").text(WallBoard.Page.P3.order_call_servicelevel+"%");
		$("#pg3_arsorder_in").text(WallBoard.Page.P3.arsorder_in);
		$("#pg3_order_call_in").text(WallBoard.Page.P3.order_call_in);
		$("#pg3_order_call_answer").text(WallBoard.Page.P3.order_call_answer);
		$("#pg3_cs_call_in").text(WallBoard.Page.P3.cs_call_in);
		$("#pg3_cs_call_answer").text(WallBoard.Page.P3.cs_call_answer);
		$("#pg3_order_ag_talk").text(WallBoard.Page.P3.order_ag_talk);
		$("#pg3_order_ag_acw").text(WallBoard.Page.P3.order_ag_acw);
		$("#pg3_order_ag_ready").text(WallBoard.Page.P3.order_ag_ready);
		$("#pg3_order_ag_login").text(WallBoard.Page.P3.order_ag_login);
		$("#pg3_cs_ag_talk").text(WallBoard.Page.P3.cs_ag_talk);
		$("#pg3_cs_ag_acw").text(WallBoard.Page.P3.cs_ag_acw);
		$("#pg3_cs_ag_ready").text(WallBoard.Page.P3.cs_ag_ready);
		$("#pg3_cs_ag_login").text(WallBoard.Page.P3.cs_ag_login);
		$("#pg3_tot_ag_talk").text(WallBoard.Page.P3.tot_ag_talk);
		$("#pg3_tot_ag_acw").text(WallBoard.Page.P3.tot_ag_acw);
		$("#pg3_tot_ag_ready").text(WallBoard.Page.P3.tot_ag_ready);
		$("#pg3_tot_ag_login").text(WallBoard.Page.P3.tot_ag_login);
	},
	P4 : function(){
		$("#pg4_arsorder_ing").text(WallBoard.Page.P4.arsorder_ing);
		$("#pg4_order_call_wait").text(WallBoard.Page.P4.order_call_wait);
		$("#pg4_cs_call_wait").text(WallBoard.Page.P4.cs_call_wait);
		$("#pg4_order_call_answer_rate").text(WallBoard.Page.P4.order_call_answer_rate+"%");
		$("#pg4_cs_call_answer_rate").text(WallBoard.Page.P4.cs_call_answer_rate+"%");
		$("#pg4_arsorder_in").text(WallBoard.Page.P4.arsorder_in);
		$("#pg4_order_call_in").text(WallBoard.Page.P4.order_call_in);
		$("#pg4_order_call_answer").text(WallBoard.Page.P4.order_call_answer);
		$("#pg4_cs_call_in").text(WallBoard.Page.P4.cs_call_in);
		$("#pg4_cs_call_answer").text(WallBoard.Page.P4.cs_call_answer);
		$("#pg4_order_ag_talk").text(WallBoard.Page.P4.order_ag_talk);
		$("#pg4_order_ag_acw").text(WallBoard.Page.P4.order_ag_acw);
		$("#pg4_order_ag_ready").text(WallBoard.Page.P4.order_ag_ready);
		$("#pg4_order_ag_login").text(WallBoard.Page.P4.order_ag_login);
		$("#pg4_cs_ag_talk").text(WallBoard.Page.P4.cs_ag_talk);
		$("#pg4_cs_ag_acw").text(WallBoard.Page.P4.cs_ag_acw);
		$("#pg4_cs_ag_ready").text(WallBoard.Page.P4.cs_ag_ready);
		$("#pg4_cs_ag_login").text(WallBoard.Page.P4.cs_ag_login);
		$("#pg4_tot_ag_talk").text(WallBoard.Page.P4.tot_ag_talk);
		$("#pg4_tot_ag_acw").text(WallBoard.Page.P4.tot_ag_acw);
		$("#pg4_tot_ag_ready").text(WallBoard.Page.P4.tot_ag_ready);
		$("#pg4_tot_ag_login").text(WallBoard.Page.P4.tot_ag_login);
	},
	P5 : function(){
		$("#pg5_arsorder_ing").text(WallBoard.Page.P5.arsorder_ing);
		$("#pg5_order_call_wait").text(WallBoard.Page.P5.order_call_wait);
		$("#pg5_cs_call_wait").text(WallBoard.Page.P5.cs_call_wait);
		$("#pg5_order_call_answer_rate").text(WallBoard.Page.P5.order_call_answer_rate+"%");
		$("#pg5_cs_call_answer_rate").text(WallBoard.Page.P5.cs_call_answer_rate+"%");
		$("#pg5_order_call_servicelevel").text(WallBoard.Page.P5.order_call_servicelevel+"%");
		$("#pg5_cs_call_servicelevel").text(WallBoard.Page.P5.cs_call_servicelevel+"%");
		$("#pg5_arsorder_in").text(WallBoard.Page.P5.arsorder_in);
		$("#pg5_order_call_in").text(WallBoard.Page.P5.order_call_in);
		$("#pg5_order_call_answer").text(WallBoard.Page.P5.order_call_answer);
		$("#pg5_cs_call_in").text(WallBoard.Page.P5.cs_call_in);
		$("#pg5_cs_call_answer").text(WallBoard.Page.P5.cs_call_answer);
		$("#pg5_bucheon_ag_talk").text(WallBoard.Page.P5.bucheon_ag_talk);
		$("#pg5_bucheon_ag_acw").text(WallBoard.Page.P5.bucheon_ag_acw);
		$("#pg5_bucheon_ag_ready").text(WallBoard.Page.P5.bucheon_ag_ready);
		$("#pg5_bucheon_ag_login").text(WallBoard.Page.P5.bucheon_ag_login);
		$("#pg5_yeongdeungpo_ag_talk").text(WallBoard.Page.P5.yeongdeungpo_ag_talk);
		$("#pg5_yeongdeungpo_ag_acw").text(WallBoard.Page.P5.yeongdeungpo_ag_acw);
		$("#pg5_yeongdeungpo_ag_ready").text(WallBoard.Page.P5.yeongdeungpo_ag_ready);
		$("#pg5_yeongdeungpo_ag_login").text(WallBoard.Page.P5.yeongdeungpo_ag_login);
		$("#pg5_tot_ag_talk").text(WallBoard.Page.P5.tot_ag_talk);
		$("#pg5_tot_ag_acw").text(WallBoard.Page.P5.tot_ag_acw);
		$("#pg5_tot_ag_ready").text(WallBoard.Page.P5.tot_ag_ready);
		$("#pg5_tot_ag_login").text(WallBoard.Page.P5.tot_ag_login);
	},
	P6 : function(){
		$("#pg6_arsorder_ing").text(WallBoard.Page.P6.arsorder_ing);
		$("#pg6_order_call_wait").text(WallBoard.Page.P6.order_call_wait);
		$("#pg6_cs_call_wait").text(WallBoard.Page.P6.cs_call_wait);
		$("#pg6_order_call_answer_rate").text(WallBoard.Page.P6.order_call_answer_rate+"%");
		$("#pg6_cs_call_answer_rate").text(WallBoard.Page.P6.cs_call_answer_rate+"%");
		$("#pg6_order_call_servicelevel").text(WallBoard.Page.P6.order_call_servicelevel+"%");
		$("#pg6_arsorder_in").text(WallBoard.Page.P6.arsorder_in);
		$("#pg6_order_call_in").text(WallBoard.Page.P6.order_call_in);
		$("#pg6_order_call_answer").text(WallBoard.Page.P6.order_call_answer);
		$("#pg6_cs_call_in").text(WallBoard.Page.P6.cs_call_in);
		$("#pg6_cs_call_answer").text(WallBoard.Page.P6.cs_call_answer);
		$("#pg6_bucheon_ag_talk").text(WallBoard.Page.P6.bucheon_ag_talk);
		$("#pg6_bucheon_ag_acw").text(WallBoard.Page.P6.bucheon_ag_acw);
		$("#pg6_bucheon_ag_ready").text(WallBoard.Page.P6.bucheon_ag_ready);
		$("#pg6_bucheon_ag_login").text(WallBoard.Page.P6.bucheon_ag_login);
		$("#pg6_yeongdeungpo_ag_talk").text(WallBoard.Page.P6.yeongdeungpo_ag_talk);
		$("#pg6_yeongdeungpo_ag_acw").text(WallBoard.Page.P6.yeongdeungpo_ag_acw);
		$("#pg6_yeongdeungpo_ag_ready").text(WallBoard.Page.P6.yeongdeungpo_ag_ready);
		$("#pg6_yeongdeungpo_ag_login").text(WallBoard.Page.P6.yeongdeungpo_ag_login);
		$("#pg6_tot_ag_talk").text(WallBoard.Page.P6.tot_ag_talk);
		$("#pg6_tot_ag_acw").text(WallBoard.Page.P6.tot_ag_acw);
		$("#pg6_tot_ag_ready").text(WallBoard.Page.P6.tot_ag_ready);
		$("#pg6_tot_ag_login").text(WallBoard.Page.P6.tot_ag_login);
	},
	P7 : function(){
		$("#pg7_order_call_wait").text(WallBoard.Page.P7.order_call_wait);
		$("#pg7_order_call_in").text(WallBoard.Page.P7.order_call_in);
		$("#pg7_order_call_answer").text(WallBoard.Page.P7.order_call_answer);
		$("#pg7_order_call_abandon").text(WallBoard.Page.P7.order_call_abandon);
		$("#pg7_order_call_answer_rate").text(WallBoard.Page.P7.order_call_answer_rate+"%");
		$("#pg7_order_call_servicelevel").text(WallBoard.Page.P7.order_call_servicelevel+"%");
		$("#pg7_cs_call_wait").text(WallBoard.Page.P7.cs_call_wait);
		$("#pg7_cs_call_in").text(WallBoard.Page.P7.cs_call_in);
		$("#pg7_cs_call_answer").text(WallBoard.Page.P7.cs_call_answer);
		$("#pg7_cs_call_abandon").text(WallBoard.Page.P7.cs_call_abandon);
		$("#pg7_cs_call_answer_rate").text(WallBoard.Page.P7.cs_call_answer_rate+"%");
		$("#pg7_cs_call_servicelevel").text(WallBoard.Page.P7.cs_call_servicelevel+"%");
		$("#pg7_arsorder_in").text(WallBoard.Page.P7.arsorder_in);
		$("#pg7_bucheon_ag_login").text(WallBoard.Page.P7.bucheon_ag_login);
		$("#pg7_bucheon_ag_ready").text(WallBoard.Page.P7.bucheon_ag_ready);
		$("#pg7_bucheon_ag_talk").text(WallBoard.Page.P7.bucheon_ag_talk);
		$("#pg7_bucheon_ag_acw").text(WallBoard.Page.P7.bucheon_ag_acw);
		$("#pg7_bucheon_ag_nready").text(WallBoard.Page.P7.bucheon_ag_nready);
		$("#pg7_yeongdeungpo_ag_login").text(WallBoard.Page.P7.yeongdeungpo_ag_login);
		$("#pg7_yeongdeungpo_ag_ready").text(WallBoard.Page.P7.yeongdeungpo_ag_ready);
		$("#pg7_yeongdeungpo_ag_talk").text(WallBoard.Page.P7.yeongdeungpo_ag_talk);
		$("#pg7_yeongdeungpo_ag_acw").text(WallBoard.Page.P7.yeongdeungpo_ag_acw);
		$("#pg7_yeongdeungpo_ag_nready").text(WallBoard.Page.P7.yeongdeungpo_ag_nready);
		$("#pg7_tot_ag_login").text(WallBoard.Page.P7.tot_ag_login);
		$("#pg7_tot_ag_ready").text(WallBoard.Page.P7.tot_ag_ready);
		$("#pg7_tot_ag_talk").text(WallBoard.Page.P7.tot_ag_talk);
		$("#pg7_tot_ag_acw").text(WallBoard.Page.P7.tot_ag_acw);
		$("#pg7_tot_ag_nready").text(WallBoard.Page.P7.tot_ag_nready);
	},
	P8 : function(){
		$("#pg8_order_call_wait").text(WallBoard.Page.P8.order_call_wait);
		$("#pg8_order_call_in").text(WallBoard.Page.P8.order_call_in);
		$("#pg8_order_call_answer").text(WallBoard.Page.P8.order_call_answer);
		$("#pg8_order_call_abandon").text(WallBoard.Page.P8.order_call_abandon);
		$("#pg8_order_call_answer_rate").text(WallBoard.Page.P8.order_call_answer_rate+"%");
		$("#pg8_order_call_servicelevel").text(WallBoard.Page.P8.order_call_servicelevel+"%");
		$("#pg8_cs_call_wait").text(WallBoard.Page.P8.cs_call_wait);
		$("#pg8_cs_call_in").text(WallBoard.Page.P8.cs_call_in);
		$("#pg8_cs_call_answer").text(WallBoard.Page.P8.cs_call_answer);
		$("#pg8_cs_call_abandon").text(WallBoard.Page.P8.cs_call_abandon);
		$("#pg8_cs_call_answer_rate").text(WallBoard.Page.P8.cs_call_answer_rate+"%");
		$("#pg8_cs_call_servicelevel").text(WallBoard.Page.P8.cs_call_servicelevel+"%");
		$("#pg8_jh_call_wait").text(WallBoard.Page.P8.jh_call_wait);
		$("#pg8_jh_call_in").text(WallBoard.Page.P8.jh_call_in);
		$("#pg8_jh_call_answer").text(WallBoard.Page.P8.jh_call_answer);
		$("#pg8_jh_call_abandon").text(WallBoard.Page.P8.jh_call_abandon);
		$("#pg8_jh_call_answer_rate").text(WallBoard.Page.P8.jh_call_answer_rate+"%");
		$("#pg8_arsorder_in").text(WallBoard.Page.P8.arsorder_in);
		$("#pg8_bucheon_ag_login").text(WallBoard.Page.P8.bucheon_ag_login);
		$("#pg8_bucheon_ag_ready").text(WallBoard.Page.P8.bucheon_ag_ready);
		$("#pg8_bucheon_ag_talk").text(WallBoard.Page.P8.bucheon_ag_talk);
		$("#pg8_bucheon_ag_acw").text(WallBoard.Page.P8.bucheon_ag_acw);
		$("#pg8_bucheon_ag_nready").text(WallBoard.Page.P8.bucheon_ag_nready);
		$("#pg8_yeongdeungpo_ag_login").text(WallBoard.Page.P8.yeongdeungpo_ag_login);
		$("#pg8_yeongdeungpo_ag_ready").text(WallBoard.Page.P8.yeongdeungpo_ag_ready);
		$("#pg8_yeongdeungpo_ag_talk").text(WallBoard.Page.P8.yeongdeungpo_ag_talk);
		$("#pg8_yeongdeungpo_ag_acw").text(WallBoard.Page.P8.yeongdeungpo_ag_acw);
		$("#pg8_yeongdeungpo_ag_nready").text(WallBoard.Page.P8.yeongdeungpo_ag_nready);
		$("#pg8_tot_ag_login").text(WallBoard.Page.P8.tot_ag_login);
		$("#pg8_tot_ag_ready").text(WallBoard.Page.P8.tot_ag_ready);
		$("#pg8_tot_ag_talk").text(WallBoard.Page.P8.tot_ag_talk);
		$("#pg8_tot_ag_acw").text(WallBoard.Page.P8.tot_ag_acw);
		$("#pg8_tot_ag_nready").text(WallBoard.Page.P8.tot_ag_nready);
		$("#pg8_tot_ag_restedu").text(WallBoard.Page.P8.tot_ag_restedu);
		$("#pg8_tot_ag_rec").text(WallBoard.Page.P8.tot_ag_rec);
		$("#pg8_tot_ag_meal").text(WallBoard.Page.P8.tot_ag_meal);
		$("#pg8_tot_ag_bwk").text(WallBoard.Page.P8.tot_ag_bwk);
	},
	P9 : function(){
		$("#pg9_order_call_wait").text(WallBoard.Page.P9.order_call_wait);
		$("#pg9_order_call_in").text(WallBoard.Page.P9.order_call_in);
		$("#pg9_order_call_answer").text(WallBoard.Page.P9.order_call_answer);
		$("#pg9_order_call_abandon").text(WallBoard.Page.P9.order_call_abandon);
		$("#pg9_order_call_answer_rate").text(WallBoard.Page.P9.order_call_answer_rate+"%");
		$("#pg9_order_call_servicelevel").text(WallBoard.Page.P9.order_call_servicelevel+"%");
		$("#pg9_cs_call_wait").text(WallBoard.Page.P9.cs_call_wait);
		$("#pg9_cs_call_in").text(WallBoard.Page.P9.cs_call_in);
		$("#pg9_cs_call_answer").text(WallBoard.Page.P9.cs_call_answer);
		$("#pg9_cs_call_abandon").text(WallBoard.Page.P9.cs_call_abandon);
		$("#pg9_cs_call_answer_rate").text(WallBoard.Page.P9.cs_call_answer_rate+"%");
		$("#pg9_cs_call_servicelevel").text(WallBoard.Page.P9.cs_call_servicelevel+"%");
		$("#pg9_arsorder_in").text(WallBoard.Page.P9.arsorder_in);
		$("#pg9_tot_ag_restedu").text(WallBoard.Page.P9.tot_ag_restedu);
		$("#pg9_tot_ag_rec").text(WallBoard.Page.P9.tot_ag_rec);
		$("#pg9_tot_ag_meal").text(WallBoard.Page.P9.tot_ag_meal);
		$("#pg9_tot_ag_bwk").text(WallBoard.Page.P9.tot_ag_bwk);
	}
}

/**
 * 보여줄 화면을 전환한다.
**/
function view_board(num){

	WallBoard.Page.Index = num;
	getWallboard();

	$(".px-3").hide();
	$("#board_"+num).show();
	toggle_nav(num);
}

/**
 * 화면 상단 nav-bar 액티브 상태를 전환.
**/
function toggle_nav(num){
	var activedClassName = $(".nav-rolling.active").attr('class');

	$(".nav-rolling.active").attr('class',activedClassName.substr(0,activedClassName.length-7));
	var activingClassName = $("#nav_"+num).attr('class');
	$("#nav_"+num).attr('class', activingClassName+' active');
}

/**
 * 화면 상단의 표기 시각을 리프레시 한다.
**/
function time_refresh(){
	$("#a_time").text(getYmdHis());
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
	window.close();
}