let tenantList = [];
let switchList = [];
let skillLevelList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    personSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/person",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
                if(data) {
                    data();
                }
            }
        });
    },
    personSave: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (form["formName"].trim() === "") {
            dsAlert("Name을 입력하세요.", "danger");
            return;
        }

        const body = {
            dbid: form["formDbid"],
            tenantId: form["formTenant"],
            name: form["formName"],
            first: form["formFirst"],
            last: form["formLast"],
            employeeId: form["formEmployeeId"],
            alias: form["formAlias"],
            state: form["formState"]
        };
        dsConfirm("저장하시겠습니까?", function () {
            let method = "PUT";
            if (!form["formDbid"]) {
                method = 'POST';
            }
            axboot.ajax({
                type: method,
                url: "/api/v1/cme/person",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("저장이 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.personSearch, function(){
                        if(res.list) {
                            ACTIONS.dispatch(ACTIONS.personDetailSearch, res.list[0]);
                        } else {
                            ACTIONS.dispatch(ACTIONS.personDetailSearch, form);
                        }
                    });
                }
            });
        });
    },
    personRemove: function (caller, act, data) {
        const list = caller.gridView01.getData("selected");
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/cme/person",
                cache: false,
                data: JSON.stringify(list),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.personSearch);
                }
            });
        });
    },

    formClear: function (caller, act, data) {
        dsConfirm("입력 정보를 초기화 하시겠습니까?", function () {
            caller.formView01.clearData();
            caller.formView01.clearComponent();
            caller.gridView02.clear();
            caller.gridView03.clear();
            caller.gridView04.clear();
            caller.gridView10.clear();
        });
    },
    personDetailSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/person/" + data.dbid,
            cache: false,
            data: {},
            callback: function (res) {
                caller.formView01.setData(res.list[0]);
            }
        });
        ACTIONS.dispatch(ACTIONS.dependencySearch, data);
        ACTIONS.dispatch(ACTIONS.agentLoginSearch, data);
        ACTIONS.dispatch(ACTIONS.skillSearch, data);
        ACTIONS.dispatch(ACTIONS.userSearch, data);
        ACTIONS.dispatch(ACTIONS.annexSearch, data);
    },

    agentLoginSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: '/api/v1/cme/person/agent-login',
            cache: false,
            data: {id: data.dbid},
            callback: function (res) {
                caller.gridView03.setData(res.list);
            }
        });
    },
    agentLoginAddModal: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (!form["dbid"]) {
            dsToast("Person을 선택해주세요", "danger");
            return;
        }

        dsModal({
            progCd: 'cm-agent-login-modal',
            width: 1000,
            height: 900,
            sendData: {
                tenantId: form["formTenant"],
                parentName: form["formName"]
            },
            callback: function (data) {
                const params = {
                    agentLoginList: data,
                    personId: form["dbid"]
                };
                axboot.ajax({
                    type: "POST",
                    url: "/api/v1/cme/person/agent-login",
                    cache: false,
                    data: JSON.stringify(params),
                    callback: function (res) {
                        dsToast("저장이 완료되었습니다.");
                        ACTIONS.dispatch(ACTIONS.agentLoginSearch, {dbid: form["dbid"]});
                    }
                });
            }
        });
    },
    agentLoginRemove: function (caller, act, data) {
        const list = caller.gridView03.getData("selected");
        const form = caller.formView01.getData();

        const params = {
            agentLoginList: list,
            personId: form["dbid"]
        };
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/cme/person/agent-login",
                cache: false,
                data: JSON.stringify(params),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.agentLoginSearch, {dbid: form["dbid"]});
                }
            });
        });
    },

    skillSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: '/api/v1/cme/person/skill',
            cache: false,
            data: {id: data.dbid},
            callback: function (res) {
                caller.gridView04.setData(res.list);
            }
        });
    },
    skillAddModal: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (!form["dbid"]) {
            dsToast("Person을 선택해주세요", "danger");
            return;
        }

        dsModal({
            progCd: 'cm-skill-modal',
            width: 1000,
            height: 900,
            sendData: {
                tenantId: form["formTenant"],
                parentName: form["formName"]
            },
            callback: function (data) {
                if (data.length === 0) return;

                data.forEach(n => n.level ??= 1);
                const params = {
                    skillList: data,
                    personId: form["dbid"]
                };
                axboot.ajax({
                    type: "POST",
                    url: "/api/v1/cme/person/skill",
                    cache: false,
                    data: JSON.stringify(params),
                    callback: function (res) {
                        dsToast("저장이 완료되었습니다.");
                        ACTIONS.dispatch(ACTIONS.skillSearch, {dbid: form["dbid"]});
                    }
                });
            }
        });
    },
    skillRemove: function (caller, act, data) {
        const list = caller.gridView04.getData("selected");
        const form = caller.formView01.getData();

        const params = {
            skillList: list,
            personId: form["dbid"]
        };
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/cme/person/skill",
                cache: false,
                data: JSON.stringify(params),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.skillSearch, {dbid: form["dbid"]});
                }
            });
        });
    },

    userSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: '/api/v1/cme/person/user',
            cache: false,
            data: {id: data.dbid},
            callback: function (res) {
                caller.gridView05.setData(res.list);
            }
        });
    },
    userAddModal: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (!form["dbid"]) {
            dsToast("Person을 선택해주세요", "danger");
            return;
        }

        dsModal({
            progCd: 'cm-user-modal',
            width: 1100,
            height: 900,
            sendData: {
                tenantId: form["formTenant"],
                parentName: form["formName"]
            },
            callback: function (data) {
                if (data.length === 0) return;

                const params = {
                    userList: data,
                    personId: form["dbid"]
                };
                axboot.ajax({
                    type: "POST",
                    url: "/api/v1/cme/person/user",
                    cache: false,
                    data: JSON.stringify(params),
                    callback: function (res) {
                        dsToast("저장이 완료되었습니다.");
                        ACTIONS.dispatch(ACTIONS.userSearch, {dbid: form["dbid"]});
                    }
                });
            }
        });
    },
    userRemove: function (caller, act, data) {
        const list = caller.gridView05.getData("selected");
        const form = caller.formView01.getData();

        const params = {
            userList: list,
            personId: form["dbid"]
        };
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/cme/person/user",
                cache: false,
                data: JSON.stringify(params),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.userSearch, {dbid: form["dbid"]});
                }
            });
        });
    },

    dependencySearch: function (caller, act, data) {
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

    annexSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/common/annex/" + data.dbid,
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView10.setData(res.list);
            }
        });
    },
    annexPopup: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (!form["dbid"]) {
            dsToast("대상을 선택해주세요", "danger");
            return;
        }

        const promptDialog = new ax5.ui.dialog();
        promptDialog.setConfig({
            title: "Annex",
            theme: "primary",
            onStateChanged: function (e) {
                if (this.state === "open") {
                    data?.section && $('input[data-dialog-prompt="section"]').prop('readonly', true);
                    data?.key && $('input[data-dialog-prompt="key"]').prop('readonly', true);
                }
            }
        });
        promptDialog.prompt({
            input: {
                section: {label: "1. Section", placeholder: "*Section", required: true, value: data?.section ?? ''},
                key: {label: "2. Key", placeholder: "*Key", required: true, value: data?.key ?? ''},
                value: {label: "3. Value", placeholder: "-", required: false, value: data?.value ?? ''},
            },
        }, function () {
            console.log(this);
            if (this.key === "ok") {
                axboot.ajax({
                    type: "POST",
                    url: "/api/v1/cme/common/annex/" + form["dbid"],
                    cache: false,
                    data: JSON.stringify(this.input),
                    callback: function (res) {
                        dsToast("저장이 완료되었습니다.");
                        ACTIONS.dispatch(ACTIONS.annexSearch, form);
                    }
                });
            }
        });
    },
    annexRemove: function (caller, act, data) {
        const form = caller.formView01.getData();
        const list = caller.gridView10.getData("selected");
        if(list.length === 0) {
            dsToast("삭제할 대상을 선택해 주세요.", "warning");
            return;
        }
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/cme/common/annex",
                cache: false,
                data: JSON.stringify(list),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.annexSearch, form);
                }
            });
        });
    },

    excelExport: function (caller, act, data) {
        caller.gridView01.exportExcel();
    },
});

// fnObj 기본 함수 스타트와 리사이즈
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
        _this.gridView05.initView();
        _this.gridView10.initView();

        if (parent.$("[data-ax5select='headerTenant']").length > 0) {
            const tenantId = parent.$("[data-ax5select='headerTenant']").ax5select("getValue")[0].value;
            $("[data-ax5select='searchTenant']").ax5select("setValue", tenantId, true);
            $("[data-ax5select='formTenant']").ax5select("setValue", tenantId, true);
        }
//        ACTIONS.dispatch(ACTIONS.personSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.personSearch);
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
                ACTIONS.dispatch(ACTIONS.personSave);
            }
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                fnObj.formView01.clearComponent();
                fnObj.gridView02.clear();
                fnObj.gridView03.clear();
                fnObj.gridView04.clear();
                fnObj.gridView05.clear();
                fnObj.gridView10.clear();
                $("#formName").focus();
                dsToast("Place properties를 입력 후 저장하세요.");
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.personRemove);
            }
        });
        axboot.buttonClick(this, "data-grid-view-03-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.agentLoginAddModal);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.agentLoginRemove);
            }
        });
        axboot.buttonClick(this, "data-grid-view-04-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.skillAddModal);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.skillRemove);
            }
        });
        axboot.buttonClick(this, "data-grid-view-05-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.userAddModal);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.userRemove);
            }
        });
        axboot.buttonClick(this, "data-grid-view-10-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.annexPopup);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.annexRemove);
            }
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        $("[data-ax5select='searchTenant']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    ACTIONS.dispatch(ACTIONS.personSearch);
                    const tenantId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].value;
                    $("[data-ax5select='formTenant']").ax5select("setValue", tenantId);
                }
            },
            options: tenantList,
        });
    },
    setData: function (data) {
        $("[data-ax5select='searchTenant']").ax5select("setValue", data.tenantId);
    },
    getData: function () {
        const tenantId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].value;
        const filter = $("#filter").val();
        return {
            tenantId: tenantId,
            filter: filter
        }
    }
});

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formDbid: "",
            formTenant: tenantList[0].value,
            formName: "",
            formFirst: "",
            formLast: "",
            formEmployeeId: "",
            formAlias: "",
            formState: "Y"
        };
    },
    initView: function () {
        this.target = $("#formView01");
        this.model = new ax5.ui.binder();
        this.model.setModel(this.getDefaultData(), this.target);
        this.modelFormatter = new axboot.modelFormatter(this.model);

        $("[data-ax5select='formTenant']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: tenantList,
        });
        $("[data-ax5select='formTenant']").ax5select("disable", true);
    },
    getData: function () {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.formTenant = $("[data-ax5select='formTenant']").ax5select("getValue")[0].value;
        return $.extend({}, data);
    },
    setData: function (data) {
        $("[data-ax5select='formTenant']").ax5select("setValue", data.tenantId);

        data.formDbid = data.dbid;
        data.formTenant = data.tenantId;
        data.formName = data.name;
        data.formFirst = data.first;
        data.formLast = data.last;
        data.formEmployeeId = data.employeeId;
        data.formAlias = data.alias;
        data.formState = data.state;

        this.model.setModel(data);
        this.modelFormatter.formatting();

    },
    clearData: function () {
        this.model.setModel(this.getDefaultData());
    },
    clearComponent: function () {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.dbid = "";
        data.formDbid = data.dbid;
        this.model.setModel(data);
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
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {
                    key: "name",
                    label: "Name",
                    width: 130,
                    align: "center",
                    sortable: true,
                    styleClass: "column-highlight"
                },
                {key: "first", label: "First", width: 130, align: "center", sortable: true},
                {key: "last", label: "Last", width: 130, align: "center", sortable: true},
                {key: "employeeId", label: "EmployeeId", width: 130, align: "center", sortable: true},
                {
                    key: "tenantId", label: "Tenant", width: 130, align: "center", sortable: true,
                    formatter: function () {
                        const tenant = tenantList.find(n => n.value === this.value);
                        return tenant ? tenant.text : "";
                    }
                },
                {key: "alias", label: "Alias", width: 130, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 1) {
                        ACTIONS.dispatch(ACTIONS.personDetailSearch, this.item);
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
        this.target.exportExcel("Person List" + getDateString() + ".xls");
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

fnObj.gridView03 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-03"]'),
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "code", label: "Code", width: 130, align: "center", sortable: true},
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

fnObj.gridView04 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-04"]'),
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "name", label: "Name", width: 130, align: "center", sortable: true},
                {
                    key: "level", label: "Level", width: 130, align: "center",
                    formatter: function () {
                        const skillLevel = skillLevelList.find(n => n.value === this.value);
                        return skillLevel ? skillLevel.text : "선택";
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
    }
});

fnObj.gridView05 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-05"]'),
            columns: [
                {key: "id", label: "ID", width: 0, align: "center", sortable: true},
                {key: "userCd", label: "아이디", width: 130, sortable: true, align: "center"},
                {key: "userNm", label: "사용자 명", width: 130, sortable: true, align: "center"},
                {key: "pathName", label: "조직", width: 250, align: "center", sortable: true}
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

fnObj.gridView10 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-10"]'),
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "section", label: "Section", width: 120, align: "center", sortable: true},
                {key: "key", label: "Key", width: 120, align: "center", sortable: true, styleClass: "column-highlight"},
                {key: "value", label: "Value", width: 120, align: "center", sortable: true}
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 2) {
                        ACTIONS.dispatch(ACTIONS.annexPopup, this.item);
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