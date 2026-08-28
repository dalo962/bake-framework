let ref = '';
let parentName = '';
let parentId = 0;

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },
    userSearch: function (caller, act, data) {
        console.log($.extend(caller.searchView.getData(), {excludeId: parentId}));
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/org/user",
            cache: false,
            data: $.extend(caller.searchView.getData(), {excludeId: parentId}),
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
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

    $("input[type=text]").keypress(function (e) {
        if (e.keyCode === 13) {
            ACTIONS.dispatch(ACTIONS.userSearch);
        }
    });

    parentId = parent.modalObj[ref].getData().parentId;
    parentName = parent.modalObj[ref].getData().parentName;
    $("#pageName").text(parentName);

    setTimeout(function (){
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.gridView01.initView();

        ACTIONS.dispatch(ACTIONS.userSearch);
    }, 100);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.userSearch);
            },
            "close": function () {
                ACTIONS.dispatch(ACTIONS.modalClose);
            },
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                dsConfirm(`선택한 대상을 ${parentName}에 추가하시겠습니까?`, function () {
                    ACTIONS.dispatch(ACTIONS.modalCallback, fnObj.gridView01.getData("selected"));
                    ACTIONS.dispatch(ACTIONS.modalClose);
                });
            },
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        searchObj.orgInit();
    },
    setData: function (data) {
//    	$("[data-ax5select='comSelect']").ax5select("setValue", data.companyCd);
    },
    getData: function () {
        const filter = $("#filter").val();
        return {
            orgIdList: searchObj.orgIdList,
            filter: filter
        };
    },
});

fnObj.gridView01 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-01"]'),
            columns: [
                {
                    key: "pathName", label: "조직", width: 300, align: "center", sortable: true,
                    formatter: function () {
                        if (!this.value) {
                            return "소속없음";
                        } else {
                            return this.value;
                        }
                    }
                },
                {key: "userCd", label: "아이디", width: 130, sortable: true, align: "center"},
                {key: "userNm", label: "사용자 명", width: 130, sortable: true, align: "center"},
            ],
            body: {
                onClick: function () {
                    this.self.select(this.dindex);
                }
            }
        });
    },
    setData: function (_data) {
        this.target.setData(_data);
    },
    setValue: function (index, key, value) {
        this.target.setValue(index, key, value);
    },
    getData: function (_type) {
        const list = this.target.getList(_type);
        list.forEach(item => item.level ??= 0);
        return list;
    },
});
