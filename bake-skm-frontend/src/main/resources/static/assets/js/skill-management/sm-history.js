var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    historySearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/skill-management/history",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                console.log(res);
                caller.gridView01.setData(res.list);
            }
        });
    },
    historyDetailModal: function (caller, act, data) {
        const historyId = data.id;
        dsModal({
            progCd: 'sm-history-detail-modal',
            width: 600,
            height: 900,
            sendData: {
                parentId: historyId
            },
            callback: function (data) {
            }
        });
    },
});

fnObj.pageStart = function () {
    const _this = this;

    setTimeout(function() {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.gridView01.initView();
    }, 100);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.historySearch);
            }
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        searchObj.dateInit();
        searchObj.orgInit();
    },
    setData: function (data) {
    },
    getData: function () {
        const startDate = $("#startDate").val().replaceAll("-", "");
        const endDate = $("#endDate").val().replaceAll("-", "");
        const orgId = searchObj.orgIdList;
        const filter = $("#filter").val();
        return {
            orgIdList: orgId,
            filter: filter,
            startDate: startDate,
            endDate: endDate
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
                {key: "id", label: "ID", width: 50, align: "center", sortable: true, styleClass: "column-highlight"},
                {key: "orderedAt", label: "작업일시", width: 150, align: "center", sortable: true},
                {key: "actionType", label: "작업구분", width: 100, align: "center", sortable: true},
                {key: "cartName", label: "카트명", width: 100, align: "center", sortable: true},
                {key: "userCd", label: "상담사ID", width: 100, align: "center", sortable: true},
                {key: "userNm", label: "상담사명", width: 100, align: "center", sortable: true},
                {key: "pathName", label: "조직", width: 300, align: "left", sortable: true},
                {key: "historyDetail", label: "변경스킬", width: 300, align: "left", sortable: true},
                {key: "createdBy", label: "작업자", width: 100, align: "center", sortable: true},
                {key: "createdAt", label: "완료일시", width: 150, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 0) {
                        ACTIONS.dispatch(ACTIONS.historyDetailModal, this.item);
                    } else {
                        this.self.select(this.dindex);
                    }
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