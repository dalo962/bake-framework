let applicationList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    programSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/program",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
    programSave: function (caller, act, data) {
        dsConfirm("저장 하시겠습니까?", function () {
            let saveList = [].concat(caller.gridView01.getData());
            saveList = saveList.concat(caller.gridView01.getData("deleted"));

            axboot.ajax({
                type: "POST",
                url: "/api/v1/system/program",
                cache: false,
                data: JSON.stringify(saveList),
                callback: function (res) {
                    ACTIONS.dispatch(ACTIONS.programSearch);
                    dsToast("저장 되었습니다.");
                }
            });
        });
    },
    programAdd: function (caller, act, data) {
        caller.gridView01.addRow();
    },
    programRemove: function (caller, act, data) {
        caller.gridView01.delRow("selected");
    }
});

fnObj.pageStart = function () {
    const _this = this;
    $("input[type=text]").keypress(function (e) {
        if (e.keyCode === 13) {
            ACTIONS.dispatch(ACTIONS.programSearch);
        }
    });

    axboot.call({
        type: "GET",
        url: "/api/v1/system/application/me",
        data: {},
        callback: function (res) {
            res.list.forEach(function (n) {
                applicationList.push({text: n.name, value: n.id});
            });
        }
    }).done(function () {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.gridView01.initView();

        ACTIONS.dispatch(ACTIONS.programSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.programSearch);
            },
            "save": function () {
                ACTIONS.dispatch(ACTIONS.programSave);
            }
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.programAdd);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.programRemove);
            }
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        $("[data-ax5select='searchApplication']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    ACTIONS.dispatch(ACTIONS.programSearch);
                }
            },
            options: applicationList,
        });
    },
    setData: function (data) {
        $("[data-ax5select='searchApplication']").ax5select("setValue", data.applicationId);
    },
    getData: function () {
        const applicationId = $("[data-ax5select='searchApplication']").ax5select("getValue")[0].value;
        const filter = $("#filter").val();
        return {
            applicationId: applicationId,
            filter: filter
        }
    }
});

fnObj.gridView01 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 2,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-01"]'),
            columns: [
                {key: "applicationId", label: "applicationId", width: 0, align: "left", editor: "text"},
                {key: "progNm", label: "프로그램 명", width: 200, align: "left", editor: "text"},
                {key: "progPh", label: "경로", width: 300, align: "left", editor: "text"},
                {key: "schAh", label: "조회", width: 50, align: "center", editor: "checkYn"},
                {key: "savAh", label: "저장", width: 50, align: "center", editor: "checkYn"},
                {key: "exlAh", label: "엑셀", width: 50, align: "center", editor: "checkYn"},
                {key: "delAh", label: "삭제", width: 50, align: "center", editor: "checkYn"},
                {key: "fn1Ah", label: "FN1", width: 50, align: "center", editor: "checkYn"},
                {key: "fn2Ah", label: "FN2", width: 50, align: "center", editor: "checkYn"},
                {key: "fn3Ah", label: "FN3", width: 50, align: "center", editor: "checkYn"},
                {key: "fn4Ah", label: "FN4", width: 50, align: "center", editor: "checkYn"},
                {key: "fn5Ah", label: "FN5", width: 50, align: "center", editor: "checkYn"},
                {key: "remark", label: "비고", width: 150, editor: "text"}
            ],
            body: {
                onClick: function () {
                    this.self.select(this.dindex, {selectedClear: true});
                }
            }
        });
    },
    getData: function (_type) {
        let list = [];
        const _list = this.target.getList(_type);

        if (_type === "modified" || _type === "deleted") {
            list = ax5.util.filter(_list, function () {
                return this.progNm && this.progPh;
            });
        } else {
            list = _list;
        }
        return list;
    },
    addRow: function () {
        this.target.addRow({
            __created__: true,
            useYn: "N",
            applicationId: $("[data-ax5select='searchApplication']").ax5select("getValue")[0].value
        }, "last");
        this.target.focus("END");
    }
});