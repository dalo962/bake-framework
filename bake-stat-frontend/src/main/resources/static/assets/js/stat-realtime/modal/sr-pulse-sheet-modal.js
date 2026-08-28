let ref = '';
let parentType = "";

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },

    sheetSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/stat/pulse/sheet",
            data: {},
            callback: function(res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
    sheetSave: function (caller, act, data) {
        dsConfirm("현재 구성을 저장하시겠습니까? 저장 후 새로고침 됩니다.", function(){
            const modifiedList = caller.gridView01.getData("modified");
            const deletedList = caller.gridView01.getData("deleted");
            const list = [...modifiedList, ...deletedList];

            axboot.ajax({
                type: "POST",
                url: "/api/v1/stat/pulse/sheet",
                data: JSON.stringify(list),
                callback: function(res) {
                    parent.window.location.reload();
                }
            });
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

    $("#pageName").text("시트 관리");

    setTimeout(function() {
        _this.pageButtonView.initView();
        _this.gridView01.initView();
        ACTIONS.dispatch(ACTIONS.sheetSearch);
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
            "add": function () {
                fnObj.gridView01.addRow();
            },
            "delete": function () {
                fnObj.gridView01.removeRow();
            },
            "save": function () {
                executeAction("sheetSave");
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
                {key: "sheetName", label: "이름", width: 120, align: "center", sortable: true, editor: "text"},
                {key: "sheetDescription", label: "설명", width: 200, align: "center", sortable: true, editor: "text"},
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
    },
    addRow: function () {
        this.target.addRow({__created__: true}, "last");
        this.target.focus("END");
    },
    removeRow: function () {
        this.target.deleteRow("selected");
    },
});