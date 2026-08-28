let tenantList = [];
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
                if(data) {
                    data();
                }
            }
        });
    },
    reserveSave: function (caller, act, data) {
        const form = caller.formView01.getData();
        const userList = caller.gridView01.getData();
        const scList = caller.gridView02.getData();
        if (form["formReserveDate"].trim() === "") {
            dsAlert("날짜를 입력하세요.", "danger");
            return;
        }
        if (form["formReserveTime"].trim() === "") {
            dsAlert("시간을 입력하세요.", "danger");
            return;
        }

        const body = {
            id: form["formId"],
            name: form["formName"],
            reserveAt: `${form["formReserveDate"]} ${form["formReserveTime"]}`,
            actionType: form["formType"],
        };
        dsConfirm("저장하시겠습니까?", function () {
            let method = "PUT";
            if (!form["formId"]) {
                method = 'POST';
            }
            axboot.ajax({
                type: method,
                url: "/api/v1/skill-management/reserve",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    ACTIONS.dispatch(ACTIONS.reserveSearch, function(){
                        if(res.list) {
                            ACTIONS.dispatch(ACTIONS.reserveDetailSearch, res.list[0]);
                        } else {
                            ACTIONS.dispatch(ACTIONS.reserveDetailSearch, form);
                        }
                    });
                    dsToast("저장이 완료되었습니다.");
                }
            });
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

    formClear: function (caller, act, data) {
        dsConfirm("입력 정보를 초기화 하시겠습니까?", function () {
            caller.formView01.clearData();
            caller.gridView02.clear();
            caller.gridView03.clear();
        });
    },
    reserveDetailSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/skill-management/reserve/" + data.id,
            cache: false,
            data: {},
            callback: function (res) {
                caller.formView01.setData(res.list[0]);
            }
        });
        ACTIONS.dispatch(ACTIONS.reserveUserSearch, data);
        ACTIONS.dispatch(ACTIONS.reserveSkillSearch, data);
        ACTIONS.dispatch(ACTIONS.reserveCartSearch, data);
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
    reserveUserAddModal: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (!form["id"]) {
            dsToast("예약을 선택해주세요", "danger");
            return;
        }

        dsModal({
            progCd: 'sm-reserve-user-modal',
            width: 1000,
            height: 900,
            sendData: {
                parentId: form["formId"],
            },
            callback: function (data) {
                const body = {
                    userList: data,
                    reserveId: form["id"]
                };
                axboot.ajax({
                    type: "POST",
                    url: "/api/v1/skill-management/reserve/user",
                    cache: false,
                    data: JSON.stringify(body),
                    callback: function (res) {
                        dsToast("저장 되었습니다.")
                        ACTIONS.dispatch(ACTIONS.reserveUserSearch, form);
                    }
                });
            }
        });
    },

    reserveSCAddModal: function (caller, act, data) {
        const form = caller.formView01.getData();
        if(form["formType"] === 'cart') {
            ACTIONS.dispatch(ACTIONS.reserveCartAddModal);
        } else {
            ACTIONS.dispatch(ACTIONS.reserveSkillAddModal);
        }
    },
    reserveSkillSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/skill-management/reserve/skill/" + data.id,
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView03.setData(res.list);
            }
        });
    },
    reserveSkillAddModal: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (!form["id"]) {
            dsToast("예약을 선택해주세요", "danger");
            return;
        }

        dsModal({
            progCd: 'sm-reserve-skill-modal',
            width: 1000,
            height: 900,
            sendData: {
                parentId: form["formId"]
            },
            callback: function (data) {
                const body = {
                    skillList: data,
                    reserveId: form["id"]
                };
                axboot.ajax({
                    type: "POST",
                    url: "/api/v1/skill-management/reserve/skill",
                    cache: false,
                    data: JSON.stringify(body),
                    callback: function (res) {
                        dsToast("저장 되었습니다.")
                        ACTIONS.dispatch(ACTIONS.reserveSkillSearch, form);
                    }
                });
            }
        });
    },

    reserveCartSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/skill-management/reserve/cart/" + data.id,
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView04.setData(res.list);
            }
        });
    },
    reserveCartAddModal: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (!form["id"]) {
            dsToast("예약을 선택해주세요", "danger");
            return;
        }

        dsModal({
            progCd: 'sm-reserve-cart-modal',
            width: 1000,
            height: 900,
            sendData: {
                parentId: form["formId"]
            },
            callback: function (data) {
                const body = {
                    cartList: data,
                    reserveId: form["id"]
                };
                axboot.ajax({
                    type: "POST",
                    url: "/api/v1/skill-management/reserve/cart",
                    cache: false,
                    data: JSON.stringify(body),
                    callback: function (res) {
                        dsToast("저장 되었습니다.")
                        ACTIONS.dispatch(ACTIONS.reserveCartSearch, form);
                    }
                });
            }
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
        url: "/api/v1/cme/tenant",
        data: {},
        callback: function (res) {
            res.list.forEach(function (n) {
                tenantList.push({text: n.name, value: n.dbid});
            });
        }
    }).call({
        type: "GET",
        url: "/api/v1/cme/common/type",
        data: {groupCode: 'Skill Level'},
        callback: function (res) {
            res.list.forEach(function (n) {
                skillLevelList.push({text: n.typeName, value: Number(n.typeCode)});
            });
        }
    }).done(function () {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.formView01.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();
        _this.gridView03.initView();
        _this.gridView04.initView();

        ACTIONS.dispatch(ACTIONS.reserveSearch);

        fnObj.gridView03.target.$target.hide();
        fnObj.gridView04.target.$target.show();
    });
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
        axboot.buttonClick(this, "data-form-view-01-btn", {
            "form-clear": function () {
                ACTIONS.dispatch(ACTIONS.formClear);
            },
            "save": function () {
                ACTIONS.dispatch(ACTIONS.reserveSave);
            }
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                $("#formName").focus();
                dsToast("Reserve properties를 입력 후 저장하세요.");
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.reserveRemove);
            }
        });
        axboot.buttonClick(this, "data-grid-view-02-btn", {
            "modify": function () {
                ACTIONS.dispatch(ACTIONS.reserveUserAddModal);
            }
        });
        axboot.buttonClick(this, "data-grid-view-03-btn", {
            "modify": function () {
                ACTIONS.dispatch(ACTIONS.reserveSCAddModal);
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
            startDate: startDate,
            endDate: endDate,
            filter: filter
        }
    }
});

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formId: "",
            formName: "",
            formReserveDate: getDateString("yyyy-MM-dd"),
            formReserveHour: 0,
            formReserveMinute: 0,
            formType: "cart",
            formState: "",
        };
    },
    initView: function () {
        const _this = this;
        _this.target = $("#formView01");
        _this.model = new ax5.ui.binder();
        _this.model.setModel(this.getDefaultData(), this.target);
        _this.modelFormatter = new axboot.modelFormatter(this.model);

        $('input[name="formType"]').on('change', function () {
            const value = this.value;
            if(value === 'cart') {
                fnObj.gridView03.target.$target.hide();
                fnObj.gridView04.target.$target.show();
            } else {
                fnObj.gridView03.target.$target.show();
                fnObj.gridView04.target.$target.hide();
            }
        });

        $("#formReserveHour").spinner({
            min: 0,
            max: 23
        }).spinner("value", 0);;

        $("#formReserveMinute").spinner({
            min: 0,
            max: 59
        }).spinner("value", 0);;
    },
    getData: function () {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.formReserveHour = $("#formReserveHour").spinner("value");
        data.formReserveMinute = $("#formReserveMinute").spinner("value");
        data.formReserveTime = String(data.formReserveHour).padStart(2, '0') + ':' + String(data.formReserveMinute).padStart(2, '0');
        return data;
    },
    setData: function (data) {
        data.formId = data.id;
        data.formName = data.name;
        data.formReserveDate = data.reserveAt.split(' ')[0];
        data.formReserveHour = data.reserveAt.split(' ')[1].split(":")[0];
        data.formReserveMinute = data.reserveAt.split(' ')[1].split(":")[1];
        data.formReserveTime = data.reserveAt.split(' ')[1];
        data.formType = data.actionType;
        data.formState = data.state;

        this.model.setModel(data);
        this.modelFormatter.formatting();
    },
    setType: function(_type) {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.formType = _type;
        this.model.setModel(data);
        this.modelFormatter.formatting();
    },
    clearData: function () {
        this.model.setModel(this.getDefaultData());
        $("#formReserveHour").spinner("value", 0);
        $("#formReserveMinute").spinner("value", 0);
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
                {key: "id", label: "ID", width: 50, align: "center", sortable: true, styleClass: 'column-highlight'},
                {key: "name", label: "Name", width: 130, align: "center", sortable: true},
                {key: "reserveAt", label: "예약일자", width: 130, align: "center", sortable: true},
                {key: "actionType", label: "타입", width: 80, align: "center", sortable: true},
                {key: "state", label: "상태", width: 80, align: "center", sortable: true},
                {key: "createdAt", label: "생성일시", width: 80, align: "center", sortable: true},
                {key: "createdBy", label: "생성자", width: 80, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 0) {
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
            target: $('[data-ax5grid="grid-view-02"]'),
            columns: [
                {key: "id", label: "", width: 0, align: "center", sortable: true},
                {key: "personId", label: "", width: 0, align: "center", sortable: true},
                {key: "pathName", label: "조직", width: 200, align: "center", sortable: true},
                {key: "userCd", label: "ID", width: 130, align: "center", sortable: true,},
                {key: "userNm", label: "이름", width: 130, align: "center", sortable: true},
                {key: "defaultCartId", label: "", width: 0, align: "center", sortable: true},
                {key: "defaultCartName", label: "대표카트", width: 130, align: "center", sortable: true},
                {key: "applyCartId", label: "", width: 0, align: "center", sortable: true},
                {key: "applyCartName", label: "현재카트", width: 130, align: "center", sortable: true},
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

fnObj.gridView03 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            target: $('[data-ax5grid="grid-view-03"]'),
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "tenantId", label: "Tenant", width: 0, align: "center"},
                {key: "name", label:"Name", width: 130, align:"center", sortable: true},
                {key: "level", label: "Level", width: 130, align: "center",
                    formatter: function () {
                        const _this = this;
                        const formatResult = '';
                        if (_this.value == null) {
                            return "<div style='position: relative; text-align: center;'>Lv1</div>";
                        } else {
                            const skill = skillLevelList.find(n => n.value === this.value);
                            return "<div style='position: relative; text-align: center;'>" + skill.text + "</div>";
                        }
                    }
                },
                {key: "alias", label: "Alias", width: 130, align: "center", sortable: true},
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

fnObj.gridView04 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            target: $('[data-ax5grid="grid-view-04"]'),
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "tenantId", label: "Tenant", width: 0, align: "center", sortable: true,
                    formatter: function () {
                        const tenant = tenantList.find(n => n.value === this.value);
                        return tenant ? tenant.text : "";
                    }
                },
                {key: "name", label:"Name", width: 130, align:"center", sortable: true},
                {key: "alias", label: "Alias", width: 130, align: "center", sortable: true},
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