let ref = '';
let parentName = "";
let parentTenantId = 0;
let parentDNType = 0;

let tenantList = [];
let switchList = [];
let dnTypeList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },

    dnSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/dn",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },

    dependencySearch: function (caller, act, data) {
        console.log(data);
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/common/dependency/" + data.dbid,
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView02.setData(res.list);
            }
        });
    },
    excelExport: function (caller, act, data) {
        caller.gridView01.exportExcel();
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
            ACTIONS.dispatch(ACTIONS.dnSearch);
        }
    });

    axboot.call({
        type: "GET",
        url: "/api/v1/cme/tenant",
        data: {},
        callback: function (res) {
            res.list.forEach(function (n) {
                tenantList.push({text: n.name, value: n.dbid});
            });
        }
    }).call({
        type: "GET",
        url: "/api/v1/cme/switch",
        data: {},
        callback: function (res) {
            res.list.forEach(function (n) {
                switchList.push({text: n.name, value: n.dbid, tenantId: n.tenantId});
            });
        }
    }).call({
        type: "GET",
        url: "/api/v1/cme/common/type",
        data: {groupCode: "DN"},
        callback: function (res) {
            res.list.forEach(function (n) {
                dnTypeList.push({text: n.typeName, value: n.typeCode});
            });
        }
    }).done(function () {
        parentTenantId = parent.modalObj[ref].getData().tenantId;
        parentName = parent.modalObj[ref].getData().parentName;
        parentDnType = parent.modalObj[ref].getData().dnType;
        $("#pageName").text(parentName);

        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();

        ACTIONS.dispatch(ACTIONS.dnSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.dnSearch);
            },
            "excel": function () {
                ACTIONS.dispatch(ACTIONS.excelExport);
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
        $("[data-ax5select='searchTenant']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: tenantList.filter(n => n.value == parentTenantId),
        });

        const tenantId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].value;
        const filterSwitchList = switchList.filter(n => n.tenantId == tenantId);
        $("[data-ax5select='searchSwitch']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    ACTIONS.dispatch(ACTIONS.dnSearch);
                }
            },
            options: [{text: "전체", value: ""}, ...filterSwitchList],
        });

        let tempDnType = [];
        if(parentDnType) {
            tempDnType.push(parentDnType);
        } else {
            tempDnType = [{text: "전체", value: ""}, ...dnTypeList];
        }
        $("[data-ax5select='searchDnType']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    ACTIONS.dispatch(ACTIONS.dnSearch);
                }
            },
            options: tempDnType,
        });
    },
    setData: function (data) {
        $("[data-ax5select='searchTenant']").ax5select("setValue", data.tenantId);
        $("[data-ax5select='searchSwitch']").ax5select("setValue", data.switchId);
        $("[data-ax5select='searchDnType']").ax5select("setValue", data.dnTypeId);
    },
    getData: function () {
        const tenantId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].value;
        const switchId = $("[data-ax5select='searchSwitch']").ax5select("getValue")[0].value;
        const dnTypeId = $("[data-ax5select='searchDnType']").ax5select("getValue")[0].value;
        const filter = $("#filter").val();
        return {
            tenantId: tenantId,
            switchId: switchId,
            dnTypeId: dnTypeId,
            filter: filter
        }
    }
});

/**
 * gridView
 */
fnObj.gridView01 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-01"]'),
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "number", label:"Number", width: 130, align:"center", sortable: true, styleClass: "column-highlight"},
                {key: "dnTypeId", label: "Type", width: 120, align: "center", sortable: true,
                    formatter: function () {
                        const dnType = dnTypeList.find(n => n.value == this.value);
                        return dnType ? dnType.text : "";
                    }
                },
                {
                    key: "switchId", label: "Switch", width: 120, align: "center", sortable: true,
                    formatter: function () {
                        const switches = switchList.find(n => n.value === this.value);
                        return switches ? switches.text : "";
                    }
                },
                {key: "alias", label: "Alias", width: 130, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 1) {
                        ACTIONS.dispatch(ACTIONS.dependencySearch, this.item);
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
    },
    exportExcel: function () {
        this.target.exportExcel("DN List" + getDateString() + ".xls");
    }
});

fnObj.gridView02 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            target: $('[data-ax5grid="grid-view-02"]'),
            columns: [
                {key: "name", label: "Name", width: 120, align: "center", sortable: true},
                {key: "type", label: "Type", width: 120, align: "center", sortable: true},
                {key: "dbid", label: "DBID", width: 100, align: "center", sortable: true},
            ],
            body: {
                onClick: function (event) {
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