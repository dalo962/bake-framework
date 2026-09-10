const actionType = {
    "SKILL_ADD" : "스킬-추가",
    "SKILL_REMOVE" : "스킬-제거",
    "CART_RECOVERY" : "대표그룹-원복",
    "CART_APPLY" : "스킬그룹-변경",
};

let skillLevelList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    reserveSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/skill-management/reserve",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
                caller.formView01.clearData();
                caller.gridView02.clear();
                caller.gridView03.clear();
                if(data) {
                    data();
                }
            }
        });
    },
    reserveRemove: function (caller, act, data) {
        const list = caller.gridView01.getData("selected");
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/skill-management/reserve",
                cache: false,
                data: JSON.stringify(list),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.reserveSearch);
                }
            });
        });
    },

    reserveDetailSearch: function (caller, act, data) {
        console.log(data);
        caller.formView01.setData(data);
        ACTIONS.dispatch(ACTIONS.reserveUserSearch, data);
        ACTIONS.dispatch(ACTIONS.reserveTargetSearch, data);
    },

    reserveUserSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/skill-management/reserve/user/" + data.id,
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView02.setData(res.list);
            }
        });
    },

    reserveTargetSearch: function (caller, act, data) {
        const form = caller.formView01.getData();
        let url = "";
        if(data.actionType.indexOf("SKILL") > -1) {
            url = "/api/v1/skill-management/reserve/skill/";
        } else {
            url = "/api/v1/skill-management/reserve/cart/";
        }
        axboot.ajax({
            type: "GET",
            url: url + data.id,
            cache: false,
            data: {},
            callback: function (res) {
                res.list.forEach(n=> {
                    n.actionType = form["formActionType"];
                    console.log(form["formActionType"]);
                });
                caller.gridView03.setData(res.list);
            }
        });
    },

    excelExport: function (caller, act, data) {
        caller.gridView01.exportExcel();
    },
});

fnObj.pageStart = function () {
    const _this = this;
    setTimeout(function(){
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.formView01.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();
        _this.gridView03.initView();

        ACTIONS.dispatch(ACTIONS.reserveSearch);
    }, 100);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.reserveSearch);
            },
            "excel": function () {
                ACTIONS.dispatch(ACTIONS.excelExport);
            },
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.reserveRemove);
            }
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        searchObj.dateInit();
    },
    setData: function (data) {
    },
    getData: function () {
        const startDate = $("#startDate").val().replaceAll("-", "");
        const endDate = $("#endDate").val().replaceAll("-", "");
        const filter = $("#filter").val();
        return {
            filter: filter,
            startDate: startDate,
            endDate: endDate
        }
    }
});

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formId: "",
            formReserveAt: "",
            formActionType: "",
            formCreatedBy: "",
            formCreatedAt: ""
        };
    },
    initView: function () {
        this.target = $("#formView01");
        this.model = new ax5.ui.binder();
        this.model.setModel(this.getDefaultData(), this.target);
        this.modelFormatter = new axboot.modelFormatter(this.model);
    },
    getData: function () {
        const data = this.modelFormatter.getClearData(this.model.get());
        return data;
    },
    setData: function (data) {
        data.formId = data.id;
        data.formReserveAt = data.reserveAt;
        data.formActionType = actionType[data.actionType];
        data.formCreatedBy = data.createdBy;
        data.formCreatedAt = data.createdAt;

        this.model.setModel(data);
        this.modelFormatter.formatting();
    },
    clearData: function () {
        this.model.setModel(this.getDefaultData());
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
                {key: "dbid", label: "예약ID", width: 0, align: "center", sortable: true},
                {key: "reserveAt", label: "예약날짜", width: 150, align: "center", sortable: true, styleClass: "column-highlight"},
                {key: "actionType", label: "예약타입", width: 120, align: "center", sortable: true,
                    formatter: function() {
                        return actionType[this.value];
                    }
                },
                {key: "createdBy", label: "예약자", width: 120, align: "center", sortable: true},
                {key: "state", label: "예약상태", width: 120, align: "center", sortable: true,
                    styleClass: function(){
                        if(this.item.state == 'R') {
                            return 'bg-info';
                        } else if(this.item.state == 'S') {
                            return 'bg-success';
                        } else if(this.item.state.indexOf('F')> -1) {
                            return 'bg-danger';
                        } else {
                            return 'bg-primary';
                        }
                    }, formatter: function(){
                        if(this.item.state == 'R') {
                            return '예약';
                        } else if(this.item.state == 'S') {
                            return '성공';
                        } else if(this.item.state.indexOf('F')> -1) {
                            return '실패-'+this.item.state;
                        } else {
                            return '-';
                        }
                    }
                },
                {key: "userCnt", label: "인원수", width: 100, align: "center", sortable: true},
                {key: "targetCnt", label: "스킬/그룹수", width: 100, align: "center", sortable: true},
                {key: "createdAt", label: "예약생성시간", width: 150, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 1) {
                        ACTIONS.dispatch(ACTIONS.reserveDetailSearch, this.item);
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
        this.target.exportExcel("Skill List" + getDateString() + ".xls");
    }
});

fnObj.gridView02 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: false,
            showLineNumber: false,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: false,
            target: $('[data-ax5grid="grid-view-02"]'),
            columns: [
                {key: "id", label: "ID", width: 0, align: "center", sortable: true},
                {key: "userNm", label: "이름", width: 80, align: "center", sortable: true},
                {key: "center", label: "센터", width: 80, align: "center", sortable: true,
                    formatter: function() {
                        return this.item.pathName.split('>')[0] || '';
                    }
                },
                {key: "part", label:"부서", width: 80, align:"center", sortable: true,
                    formatter: function() {
                        return this.item.pathName.split('>')[1] || '';
                    }
                },
                {key: "team", label: "팀", width: 80, align: "center", sortable: true,
                    formatter: function() {
                        return this.item.pathName.split('>')[2] || '';
                    }
                },
                {key: "empId", label: "시스템사번", width: 80, align: "center", sortable: true},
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
    exportExcel: function () {
        this.target.exportExcel("Skill List" + getDateString() + ".xls");
    }
});

fnObj.gridView03 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            target: $('[data-ax5grid="grid-view-03"]'),
            showLineNumber: false,
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "actionType", label: "예약타입", width: 120, align: "center", sortable: true},
                {key: "name", label: "대상", width: 200, align: "center"},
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
});