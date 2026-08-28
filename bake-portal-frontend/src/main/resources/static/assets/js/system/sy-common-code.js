var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    codeSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/common-code",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
    codeSave: function (caller, act, data) {
        dsConfirm("저장 하시겠습니까?", function () {
            let saveList = [].concat(caller.gridView01.getData("modified"));
            saveList = saveList.concat(caller.gridView01.getData("deleted"));

            axboot.ajax({
                type: "POST",
                url: "/api/v1/system/common-code",
                cache: false,
                data: JSON.stringify(saveList),
                callback: function (res) {
                    ACTIONS.dispatch(ACTIONS.codeSearch);
                    dsToast("저장 되었습니다.");
                }
            });
        });
    },
    addRow: function (caller, act, data) {
        caller.gridView01.addRow();
    },
    removeRow: function (caller, act, data) {
        caller.gridView01.delRow("selected");
    },
    excelExport: function (caller, act, data) {
        caller.gridView01.exportExcel();
    }
});

var info = {};
// fnObj 기본 함수 스타트와 리사이즈
fnObj.pageStart = function () {
    const _this = this;

    $("input[type=text]").keypress(function (e) {
        if (e.keyCode === 13) {
            ACTIONS.dispatch(ACTIONS.codeSearch);
        }
    });

    axboot.call({
        type: "GET",
        url: "/api/v1/system/common-code/group",
        cache: false,
        data: {},
        callback: function (res) {
            const resultSet = [{value: "", text: "전체"}];
            res.list.forEach(function (n) {
                resultSet.push({
                    value: n.groupCd, text: n.groupNm,
                });
            });
            $("[data-ax5select='codesel']").ax5select({
                theme: 'primary',
                options: resultSet,
                onChange: function () {
                    ACTIONS.dispatch(ACTIONS.codeSearch);
                }
            });
        }
    }).done(function () {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.gridView01.initView();

        ACTIONS.dispatch(ACTIONS.codeSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.codeSearch);
            },
            "save": function () {
                ACTIONS.dispatch(ACTIONS.codeSave);
            },
            "excel": function () {
                ACTIONS.dispatch(ACTIONS.excelExport);
            }
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.addRow);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.removeRow);
            }
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
    },
    getData: function () {
        const filter = $("#filter").val();
        const groupCd = $("[data-ax5select='codesel']").ax5select("getValue")[0].value;
        return {
            filter: filter,
            groupCd: groupCd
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
                {key: "groupCd", label: "분류코드", width: 150, align: "center", editor: {type: "text", disabled: "notCreated"}},
                {key: "groupNm", label: "분류명", width: 170, align: "center", editor: "text"},
                {key: "code", label: "코드", width: 160, align: "center", editor: {type: "text", disabled: "notCreated"}},
                {key: "name", label: "코드값", width: 280, align: "left", editor: "text"},
                {key: "sort", label: "정렬", editor: "number"},
                {key: "useYn", label: "사용여부", width: 100, editor: "checkYn"},
                {key: "remark", label: "비고", width: 120, align: "left", editor: "text"},
                {key: "data1", label: "데이터1", width: 110, align: "left", editor: "text"},
                {key: "data2", label: "데이터2", width: 110, align: "left", editor: "text"},
                {key: "data3", label: "데이터3", width: 110, align: "left", editor: "text"},
                {key: "data4", label: "데이터4", width: 110, align: "left", editor: "text"},
                {key: "data5", label: "데이터5", width: 110, align: "left", editor: "text"}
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
                return this.groupCd && this.code;
            });
        } else {
            list = _list;
        }
        return list;
    },
    addRow: function () {
        const $codeSel = $("[data-ax5select='codesel']");
        let selText = $codeSel.ax5select("getValue")[0].text;
        let selVal = $codeSel.ax5select("getValue")[0].value;

        if (selText === "전체" && selVal === "") {
            selText = "";
            selVal = "";
        }

        this.target.addRow({__created__: true, posUseYn: "N", useYn: "Y", groupCd: selVal, groupNm: selText}, "last");
        this.target.focus("END");
    },
    exportExcel: function () {
        this.target.exportExcel("공통코드_관리_" + getDateString() + ".xls");
    }
});