let groupList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    typeSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/type",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
    typeSave: function (caller, act, data) {
        const list = caller.gridView01.getData("modified").concat(caller.gridView01.getData("deleted"));
        if (list.length === 0) {
            dsAlert("변경사항이 없습니다.", "warning");
            return;
        }

        dsConfirm("변경사항을 저장하시겠습니까?", function () {
            axboot.ajax({
                type: "POST",
                url: "/api/v1/cme/type",
                cache: false,
                data: JSON.stringify(list),
                callback: function (res) {
                    dsToast("저장이 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.typeSearch);
                }
            });
        });
    },

    excelExport: function (caller, act, data) {
        caller.gridView01.exportExcel();
    },
});

fnObj.pageStart = function () {
    const _this = this;
    axboot.call({
        type: "GET",
        url: "/api/v1/cme/type/group-code",
        data: {},
        callback: function (res) {
            res.list.forEach(function (n) {
                groupList.push({text: n.groupCode, value: n.groupCode});
            });
        }
    }).done(function () {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.gridView01.initView();

        ACTIONS.dispatch(ACTIONS.typeSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.typeSearch);
            },
            "excel": function () {
                ACTIONS.dispatch(ACTIONS.excelExport);
            },
            "save": function () {
                ACTIONS.dispatch(ACTIONS.typeSave);
            }
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                fnObj.gridView01.addRow();
            },
            "delete": function () {
                fnObj.gridView01.removeRow();
            }
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        $("[data-ax5select='searchGroup']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    ACTIONS.dispatch(ACTIONS.typeSearch);
                    const groupCode = $("[data-ax5select='searchGroup']").ax5select("getValue")[0].value;
                }
            },
            options: [{text:"전체", value:""}, ...groupList],
        });
    },
    setData: function (data) {
        $("[data-ax5select='searchGroup']").ax5select("setValue", data.groupCode);
    },
    getData: function () {
        const groupCode = $("[data-ax5select='searchGroup']").ax5select("getValue")[0].value;
        const filter = $("#filter").val();
        return {
            groupCode: groupCode,
            filter: filter
        }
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
                {key: "groupCode", label: "GroupCode", width: 130, align: "center", sortable: true, editor: "text"},
                {key: "typeCode", label:"Code", width: 130, align:"center", sortable: true, editor: "number"},
                {key: "typeName", label:"Name", width: 130, align:"center", sortable: true, editor: "text"},
                {key: "alias", label:"Alias", width: 130, align:"center", sortable: true, editor: "text"},
                {key: "sort", label: "Sort", width: 130, align: "center", sortable: true, editor: "number"}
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
    exportExcel: function () {
        this.target.exportExcel("Skill List" + getDateString() + ".xls");
    }
});