let grid = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    querySearch: function (caller, act, data) {
        const qchk = $("#sqlQuery").val();
        let limit = $("#limit").val();

        if (qchk.length === 0) {
            dsToast("쿼리를 입력하세요.");
            return;
        }
        if (limit === "") {
            limit = 1000;
        } else {
            limit = Number(limit);
        }

        const params = {
            query: qchk,
            limit: limit
        };
        axboot.ajax({
            type: "POST",
            url: "api/v1/system/query",
            cache: false,
            data: JSON.stringify(params),
            callback: function (res) {
                if (res.list.length > 0) {
                    grid = Object.keys(res.list[0]);//.sort();
                    caller.gridView01.initView(grid);
                    caller.gridView01.setData(res.list);
                    dsToast("조회 rows: " + res.list.length)
                } else {
                    caller.gridView01.initView([]);
                    dsToast("조회된 결과가 없습니다.", "danger")
                }
            },
        });
    },
    excelExport: function (caller, act, data) {
        caller.gridView01.exportExcel();
    }
});

fnObj.pageStart = function () {
    this.pageButtonView.initView();
    this.searchView.initView();
    this.gridView01.initView(grid);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.querySearch);
            },
            "excel": function () {
                ACTIONS.dispatch(ACTIONS.excelExport);
            },
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
    },
    getData: function () {
        const query = $("#sqlQuery").val();
        return {
            querys: query,
        }
    }
});

fnObj.gridView01 = axboot.viewExtend(axboot.gridView, {
    initView: function (_data) {
        const columns = [];
        grid = _data;

        _data.forEach(function (n, index) {
            columns.push({
                key: n,
                label: n,
                width: 150,
                align: "center",
                //formatter: n.formatter,
                sortable: true
            });
        });

        this.target = axboot.gridBuilder({
            showRowSelector: false,
            frozenColumnIndex: 0,
            multipleSelect: false,
            target: $('[data-ax5grid="grid-view-01"]'),
            columns: columns,
            body: {
                onClick: function () {
                    this.self.select(this.dindex, {selectedClear: true});
                }
            }
        });
    },
    getData: function (_type) {
        return this.target.getList(_type);
    },
    exportExcel: function () {
        this.target.exportExcel("쿼리 조회 결과_" + getDateString() + ".xls");
    }
});