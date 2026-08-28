let ref = '';
let tenantList = [];
let skillLevelList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },

    userColorSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/stat/setting/user/agent-status/color",
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView01.setData(res.list);
                $(document).on("change", ".grid-color", function () {
                    const rowIndex = $(this).closest("[data-ax5grid-tr-data-index]").data("ax5grid-tr-data-index");
                    const color = $(this).val();

                    caller.gridView01.target.setValue(rowIndex, "value", color);
                });
            }
        });
    },
    userColorSave: function (caller, act, data) {
        const saveList = caller.gridView01.getData("modified");
        if(saveList.length === 0) {
            dsToast("변경사항이 없습니다.");
            return;
        }
        axboot.ajax({
            type: "POST",
            url: "/api/v1/stat/setting/user/agent-status",
            cache: false,
            data: JSON.stringify(saveList),
            callback: function (res) {
                parent.dsToast("저장이 완료되었습니다.");
                executeAction("modalClose");
            }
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

    $("#pageName").text("색상 변경");

    setTimeout(function() {
        _this.pageButtonView.initView();
        _this.gridView01.initView();

        ACTIONS.dispatch(ACTIONS.userColorSearch);
    }, 100);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "close": function () {
                ACTIONS.dispatch(ACTIONS.modalClose);
            },
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "apply": function () {
                dsConfirm(`변경사항은 새로고침 후 적용됩니다.\n현재 설정을 저장하시겠습니까?`, function () {
                    ACTIONS.dispatch(ACTIONS.userColorSave);
                });
            },
        });
    }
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
                {key: "userId", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "codeDbid", label: "CodeDbid", width: 0, align: "center", sortable: true},
                {key: "groupCode", label: "GroupCode", width: 0, align: "center", sortable: true},
                {key: "name", label: "Name", width: 130, align: "center", sortable: true},
                {key: "value", label: "Color", width: 130, align: "center", sortable: true,
                    formatter: function () {
                        return '<input type="color" class="grid-color" value="' + (this.value || "#ffffff") + '">';
                    }
                },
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

        return this.target.getList(_type);
    }
});