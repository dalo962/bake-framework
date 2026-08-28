let applicationList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    authSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/auth",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
                caller.formView01.clearData();
                caller.formView01.clearComponent();
                if(data) {
                    data();
                }
            }
        });
    },
    authSave: function (caller, act, data) {
        const form = caller.formView01.getData();
        const search = caller.searchView.getData();
        if (form["formName"].trim() === "") {
            dsAlert("Name을 입력하세요.", "danger");
            return;
        }

        const body = {
            id: form["formId"],
            applicationId: search["applicationId"],
            name: form["formName"],
            alias: form["formAlias"],
            sort: form["formSort"],
            state: form["formState"]
        };

        dsConfirm("저장하시겠습니까?", function () {
            let method = "PUT";
            if (form["formId"] === '') {
                method = 'POST';
            }
            axboot.ajax({
                type: method,
                url: "/api/v1/system/auth",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("저장이 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.authSearch, function(){
                        if(res.list) {
                            ACTIONS.dispatch(ACTIONS.authDetailSearch, res.list[0]);
                        } else {
                            ACTIONS.dispatch(ACTIONS.authDetailSearch, form);
                        }
                    });
                }
            });
        });
    },
    authRemove: function (caller, act, data) {
        const list = caller.gridView01.getData("selected");
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/system/auth",
                cache: false,
                data: JSON.stringify(list),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.authSearch);
                }
            });
        });
    },

    formClear: function (caller, act, data) {
        dsConfirm("입력 정보를 초기화 하시겠습니까?", function () {
            caller.formView01.clearData();
            caller.formView01.clearComponent();
            caller.gridView02.clear();
        });
    },
    authDetailSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/auth/" + data.id,
            cache: false,
            data: {},
            callback: function (res) {
                caller.formView01.setData(res.list[0]);
            }
        });
        ACTIONS.dispatch(ACTIONS.childMenuSearch, data);
    },
    childMenuSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/auth/child/menu",
            cache: false,
            data: {authId: data.id},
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
        _this.formView01.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();
        ACTIONS.dispatch(ACTIONS.authSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.authSearch);
            },
            "excel": function () {
                ACTIONS.dispatch(ACTIONS.excelExport);
            },
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                fnObj.formView01.clearComponent();
                $("#formName").focus();
                dsToast("Auth properties를 입력 후 저장하세요.");
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.authRemove);
            }
        });
        axboot.buttonClick(this, "data-form-view-01-btn", {
            "form-clear": function () {
                ACTIONS.dispatch(ACTIONS.formClear);
            },
            "save": function () {
                ACTIONS.dispatch(ACTIONS.authSave);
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
                    ACTIONS.dispatch(ACTIONS.authSearch);
                }
            },
            options: applicationList,
        });
    },
    setData: function (data) {
        $("[data-ax5select='searchApplication']").ax5select("setValue", data.tenantId);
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

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formId: "",
            formName: "",
            formAlias: "",
            formSort: 0,
            formState: "Y"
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
        return $.extend({}, data);
    },
    setData: function (data) {
        data.formId = data.id;
        data.formName = data.name;
        data.formAlias = data.alias;
        data.formState = data.state;
        data.formSort = data.sort;

        this.model.setModel(data);
        this.modelFormatter.formatting();
    },
    clearData: function () {
        this.model.setModel(this.getDefaultData());
    },
    clearComponent: function () {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.id = "";
        data.formId = data.id;
        this.model.setModel(data);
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
                {key: "id", label: "ID", width: 0, align: "center", sortable: true},
                {
                    key: "name",
                    label: "Name",
                    width: 130,
                    align: "center",
                    sortable: true,
                    styleClass: "column-highlight"
                },
                {key: "alias", label: "Alias", width: 130, align: "center", sortable: true},
                {key: "sort", label: "Sort", width: 50, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 1) {
                        ACTIONS.dispatch(ACTIONS.authDetailSearch, this.item);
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
    align: function () {
        this.target.align();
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
                {key: "parentName", label: "상위메뉴", width: 120, align: "center", sortable: true},
                {key: "childName", label: "하위메뉴", width: 120, align: "center", sortable: true},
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