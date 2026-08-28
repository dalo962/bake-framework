$(document).ready(function () {
    let sm = localStorage.getItem("sm");
    if(!sm) {
        localStorage.setItem("sm", JSON.stringify({searchOrg:{}}));
    }
    document.getElementById("logoLink").href = PORTAL_FRONT_URL;

    $("#userInfo").on("click", function() {
        dsModal({
            progCd: 'cu-theme-modal',
            width: 1000,
            height: 900,
            sendData: {
            },
            callback: function (data) {
                console.log(data);
                data ||= 'default';
                console.log(data);
                localStorage.setItem("bake-theme", data);
                location.reload();
            }
        });
    });
});
function MODAL_OPEN() {
	axboot.modal.open({
    	modalType: "USER_UP_MODAL",
        param: "",
        sendData: function () {
            return {
            };
        },
        callback: function (data) {
            caller.formView01.setEtc3Value({
                key: data.key,
                value: data.value
            });
            this.close();
        }
    });
}

function MENU_MANAGER_OPEN() {
	axboot.modal.open({
    	modalType: "MENU_MANAGER",
        param: "",
        sendData: function () {
            return {
            };
        },
        header:{
        	title: "메뉴 설정"
        }
    });
}

function HELP_LIST_OPEN() {
	var url = syskind+"/jsp/jsp_create/common/helpList.jsp";
	var name = "도움말";
	var width = 2500;
	var height = 900;
	window.open(url, name, 'top=' + ((screen.availHeight- height)/2 - 40) + ', left=' + (screen.availWidth - width) / 2 + ', width='+width+', height=' + height+',resizable=yes, directories=no, scrollbars=no');
	axboot.modal.open({
    	modalType: "HELP_LIST",
        param: "",
        sendData: function () {
            return {
            };
        },
        header:{
        	title: "도움말"
        }
    });
}

function logout() {
	//var rtnVal = confirm('지금 보고 있는 웹 페이지 창을 닫으려고 합니다.\n이 창을 닫으시겠습니까?');
	var rtnVal = dsConfirm('로그아웃 하시겠습니까?', function(){
	    location.href = PORTAL_BACKEND_URL+'/logout';
	});
}