let ref = '';
let parentId = 0;
let parentName = "";
const pageName = parent.$("#v-pageName").val();

let companyList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },
    checkCurrentTheme: function (caller, act, data) {
        let theme = localStorage.getItem("bake-theme") || "default";
        $(`[data-theme='${theme}']`).css("border","3px solid red");
    },
    initTheme: function (caller, act, data) {
        $("[data-theme]").on("click", function() {
            const theme = $(this).attr("data-theme");
            dsConfirm("선택하신 테마로 변경하시겠습니까? 변경시 화면이 새로고침됩니다.", function() {
                executeAction("modalCallback", theme);
                executeAction("modalClose");
            });
        });
    }
});

fnObj.pageStart = function () {
    const _this = this;
    
    ref = $("#v-ref").val();
    $(".ax-body").on("click", function() {
        if((Number(parent.modalObj[ref].target.css("z-index"))+1 != parent.modalZIndex)) {
            console.log(parent.modalZIndex);
            parent.modalObj[ref].target.css("z-index", parent.modalZIndex++);
        }
    });
    
    $("#pageName").text("테마선택");
    setTimeout(function() {
        _this.pageButtonView.initView();
        executeAction("checkCurrentTheme");
        executeAction("initTheme");
//        let sm = localStorage.getItem("sm");
//        sm = JSON.parse(sm);
//        sm.searchOrg[pageName] ??= {};
//        localStorage.setItem("sm", JSON.stringify(sm));
    }, 100);

};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.orgSearch);
            },
            "close": function () {
                ACTIONS.dispatch(ACTIONS.modalClose);
            },
        });
    }
});