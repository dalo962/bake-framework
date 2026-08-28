var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    applicationSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/application",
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
    applicationSave: function (caller, act, data) {
        // 유효성 검사
        const form = caller.formView01.getData();

        if (form["formName"].trim() === "") {
            dsAlert("Name을 입력하세요.", "danger");
            return;
        }
        if (form["formDisplay"].trim() === "") {
            dsAlert("Display를 입력하세요.", "danger");
            return;
        }

        const body = {
            id: form["formId"],
            name: form["formName"],
            display: form["formDisplay"],
            description: form["formDescription"],
            tooltip: form["formTooltip"],
            url: form["formUrl"],
            icon: form["formIcon"],
            color: form["formColor"],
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
                url: "/api/v1/system/application",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("저장이 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.applicationSearch, function(){
                        if(res.list) {
                            ACTIONS.dispatch(ACTIONS.applicationDetailSearch, res.list[0]);
                        } else {
                            ACTIONS.dispatch(ACTIONS.applicationDetailSearch, form);
                        }
                    });
                }
            });
        });
    },
    applicationRemove: function (caller, act, data) {
        const list = caller.gridView01.getData("selected");
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/system/application",
                cache: false,
                data: JSON.stringify(list),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.applicationSearch);
                }
            });
        });
    },

    formClear: function (caller, act, data) {
        dsConfirm("입력 정보를 초기화 하시겠습니까?", function () {
            caller.formView01.clearData();
            caller.formView01.clearComponent();
        });
    },
    applicationDetailSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/application/" + data.id,
            cache: false,
            data: {},
            callback: function (res) {
                caller.formView01.setData(res.list[0]);
            }
        });
    },
    iconSearchModal: function (caller, act, data) {
        const form = caller.formView01.getData();
        dsModal({
            progCd: 'sy-feather-icon-modal',
            width: 1000,
            height: 900,
            sendData: {},
            callback: function (data) {
                fnObj.formView01.setIcon(data);
            }
        });
    },
    excelExport: function (caller, act, data) {
        caller.gridView01.exportExcel();
    },
});

fnObj.pageStart = function () {
    const _this = this;
    axboot.call().done(function () {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.formView01.initView();
        _this.gridView01.initView();
        ACTIONS.dispatch(ACTIONS.applicationSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.applicationSearch);
            },
            "excel": function () {
                ACTIONS.dispatch(ACTIONS.excelExport);
            },
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                fnObj.formView01.clearComponent();
                $("#formName").focus();
                dsToast("Application properties를 입력 후 저장하세요.");
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.applicationRemove);
            }
        });
        axboot.buttonClick(this, "data-form-view-01-btn", {
            "form-clear": function () {
                ACTIONS.dispatch(ACTIONS.formClear);
            },
            "save": function () {
                ACTIONS.dispatch(ACTIONS.applicationSave);
            },
            "icon": function () {
                ACTIONS.dispatch(ACTIONS.iconSearchModal);
            }
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
    },
    setData: function (data) {
    },
    getData: function () {
        const filter = $("#filter").val();
        return {
            filter: filter
        }
    }
});

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formId: "",
            formName: "",
            formDisplay: "",
            formDescription: "",
            formTooltip: "",
            formUrl: "",
            formIcon: "",
            formColor: "#000000",
            formSort: "",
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
        data.formDisplay = data.display;
        data.formDescription = data.description;
        data.formTooltip = data.tooltip;
        data.formUrl = data.url;
        data.formIcon = data.icon;
        data.formColor = data.color;
        data.formSort = data.sort;
        data.formState = data.state;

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
    },
    setIcon: function (icon) {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.icon = icon;
        data.formIcon = data.icon;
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
                {key: "id", label: "ID", width: 0, align: "center", sortable: true},
                {
                    key: "name",
                    label: "Name",
                    width: 180,
                    align: "center",
                    sortable: true,
                    styleClass: "column-highlight"
                },
                {key: "sort", label: "Sort", width: 120, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 1) {
                        ACTIONS.dispatch(ACTIONS.applicationDetailSearch, this.item);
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
        this.target.exportExcel("Application List" + getDateString() + ".xls");
    }
});