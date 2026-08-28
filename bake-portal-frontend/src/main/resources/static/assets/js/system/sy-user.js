let authList = [];
let applicationList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    userSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/user",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
                caller.formView01.clear();
                if(data) {
                    data();
                }
            }
        });
    },
    userSave: function (caller, act, data) {
        const form = caller.formView01.getData();

        const userCd = form["formUserCd"];
        const userPs = form["formUserPs"];
        const userNm = form["formUserNm"];
        const userId = form["formId"];
        if (userCd.trim() === "") {
            dsToast("아이디를 입력하세요.", "danger");
            return;
        }

        if (userNm.trim() === "") {
            dsToast("사용자 명을 입력하세요.", "danger");
            return;
        }

        const reqExp = /system/i;
        if (reqExp.test(userCd) === true) {
            dsToast("'SYSTEM' 계정은 수정할 수 없습니다.", "danger");
            return;
        }

        let method = "PUT";
        if (!userId) {
            method = 'POST';

            if (userPs.trim() === "") {
                dsToast("패스워드를 입력하세요.", "danger");
                return;
            } else {
                const PWD_MIN = 8;
                const PWD_MAX = 20;

                const userPwd = userPs;
                const num = userPwd.search(/[0-9]/g);
                const eng = userPwd.search(/[a-z]/ig);
                const beng = userPwd.search(/[A-Z]/ig);
                const spe = userPwd.search(/[`~!@@#$%^&*|;:?]/gi);

                if (userPwd.length < PWD_MIN || userPwd.length > PWD_MAX) {
                    dsToast("8자리 ~ 20자리 이내로 입력해주세요.", "danger");
                    return;
                } else if (userPwd.search(userCd) > 0) {
                    dsToast("비밀번호에 ID는 포함 할 수 없습니다.", "danger");
                    return;
                } else if (userPwd.search(/(\w)\1\1/) > 0) {
                    dsToast("같은 문자를 3번 연속으로 사용하지 마세요.", "danger");
                    return;
                } else if (userPwd.search(/\s/) !== -1) {
                    dsToast("비밀번호는 공백 없이 입력해주세요.", "danger");
                    return;
                } else if (num < 0 || eng < 0 || beng < 0 || spe < 0) {
                    dsToast("영문 대-소 문자, 숫자, 특수문자를 혼합하여 입력해주세요.", "danger");
                    return;
                }
            }
        }

        const body = {
            id: form["formId"],
            userCd: form["formUserCd"],
            userPs: form["formUserPs"],
            userNm: form["formUserNm"],
            email: form["formEmail"],
            hpNo: form["formHpNo"],
            state: form["formState"]
        };

        dsConfirm("저장하시겠습니까?", function () {
            axboot.ajax({
                type: method,
                url: "/api/v1/system/user",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("저장이 완료되었습니다.");
                    console.log(res);
                    ACTIONS.dispatch(ACTIONS.userSearch, function(){
                        if(res.list) {
                            ACTIONS.dispatch(ACTIONS.userDetailSearch, res.list[0]);
                        } else {
                            ACTIONS.dispatch(ACTIONS.userDetailSearch, form);
                        }
                    });
                }
            });
        });
    },
    userRemove: function (caller, act, data) {
        const list = caller.gridView01.getData("selected");

        if (list.length < 1) {
            dsToast("삭제할 계정을 선택해 주세요.", "danger");
            return;
        }
        const reqExp = /system/i;
        let check = list.some(n => reqExp.test(n.userCd));
        if (check === true) {
            dsToast("'SYSTEM' 계정은 삭제할 수 없습니다.", "danger");
            return;
        }
        dsConfirm("삭제 하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/system/user",
                cache: false,
                data: JSON.stringify(list),
                callback: function (res) {
                    if (res.message === "Fail") {
                        dsToast("현재 로그인중인 계정은 삭제할 수 없습니다.", "danger");
                    } else {
                        dsToast("삭제 되었습니다.");
                    }
                    ACTIONS.dispatch(ACTIONS.userSearch);
                }
            });
        });
    },

    formClear: function (caller, act, data) {
        dsConfirm("정말 양식을 초기화 하시겠습니까?", function () {
            caller.formView01.clear();
            caller.gridView02.clear();
            caller.gridView03.clear();
        });
    },
    userDetailSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: ["/api/v1/system/user", data.id],
            cache: false,
            data: {},
            callback: function (res) {
                caller.formView01.setData(res.list[0]);
            }
        });
        ACTIONS.dispatch(ACTIONS.applicationSearch, {id: data.id});
        ACTIONS.dispatch(ACTIONS.orgAuthSearch, {id: data.id});
    },

    applicationSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/user/application/" + data.id,
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView02.setData(res.list);
            }
        });
    },
    applicationAddModal: function(caller, act, data) {
        const form = caller.formView01.getData();
        const id = form["formId"];
        if(!id){
            dsToast("사용자를 선택해주세요", "danger");
            return;
        }
        dsModal({
            progCd: 'sy-application-modal',
            width: 600,
            height: 500,
            sendData: {
                userId: id,
                parentName: form["formUserCd"]
            },
            callback: function (data) {
                data.forEach(n => {
                    n.applicationId = n.id
                });
                const params = {
                    userApplicationList: data,
                    userId: id
                };
                axboot.ajax({
                    type: "POST",
                    url: "/api/v1/system/user/application",
                    cache : false,
                    data: JSON.stringify(params),
                    callback: function (res) {
                        dsToast("저장이 완료되었습니다.");
                        ACTIONS.dispatch(ACTIONS.applicationSearch, {id: id});
                    }
                });
            }
        });
    },
    applicationRemove: function (caller, act, data) {
        const list = caller.gridView02.getData("selected");

        const form = caller.formView01.getData();
        const params = {
            userApplicationList: list,
            userId: form["id"]
        };
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/system/user/application",
                cache: false,
                data: JSON.stringify(params),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.applicationSearch, {id: form["id"]});
                }
            });
        });
    },
    applicationAuthChangeModal: function (caller, act, data) {
        const item = data.item;
        const form = caller.formView01.getData();

        const found = applicationList.find(
            n => n.value === item.applicationId
        );

        const parentName = found ? found.text : '';

        dsModal({
            progCd: 'sy-auth-modal',
            width: 600,
            height: 500,
            sendData: {
                applicationId: item.applicationId,
                parentName: parentName
            },
            callback: function (data) {
                const body = {
                    applicationId: item.applicationId,
                    userId: form["formId"],
                    authId: data.id
                };
                axboot.ajax({
                    type: "PUT",
                    url: "/api/v1/system/user/auth",
                    cache: false,
                    data: JSON.stringify(body),
                    callback: function (res) {
                        dsToast("권한 변경이 완료되었습니다.");
                        ACTIONS.dispatch(ACTIONS.applicationSearch, {id: form["formId"]});
                    }
                });
            }
        });
    },

    orgAuthSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/user/org/auth",
            cache: false,
            data: {id: data.id},
            callback: function (res) {
                caller.gridView03.setData(res.list);
            }
        });
    },
    orgAuthAddModal: function (caller, act, data) {
        const form = caller.formView01.getData();
        const id = form["formId"]

        if (!id) {
            dsToast("사용자를 선택해주세요", "danger");
            return;
        }

        dsModal({
            progCd: 'sy-org-modal',
            width: 400,
            height: 1000,
            sendData: {
                parentId: id,
                parentName: form["formUserCd"]
            },
            callback: function (data) {
                dsToast("저장이 완료되었습니다.");
                ACTIONS.dispatch(ACTIONS.orgAuthSearch, {id: form["id"]});
            }
        });
    },
    orgAuthRemove: function (caller, act, data) {
        const list = caller.gridView03.getData("selected");
        const form = caller.formView01.getData();

        const params = {
            userOrgAuthList: list,
            id: form["id"]
        };

        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/system/user/org/auth",
                cache: false,
                data: JSON.stringify(params),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.orgAuthSearch, {id: form["id"]});
                }
            });
        });
    },

    excelExport: function (caller, act, data) {
        caller.gridView01.exportExcel();
    }
});

fnObj.pageStart = function () {
    const _this = this;

    $("input[type=text]").keypress(function (e) {
        if (e.keyCode === 13) {
            ACTIONS.dispatch(ACTIONS.userSearch);
        }
    });

    axboot.call({
        type: "GET",
        url: "/api/v1/system/auth",
        data: {},
        callback: function (res) {
            if (res.list.length > 0) {
                res.list.forEach(n => {
                    authList.push({...n, text: `${n.alias}(${n.name})`, value: n.id});
                });
            }
        }
    }).call({
        type: "GET",
        url: "/api/v1/system/application",
        data: {},
        callback: function (res) {
            if (res.list.length > 0) {
                res.list.forEach(n => {
                    applicationList.push({...n, text: n.name, value: n.id});
                });
            }
        }
    }).done(function () {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.formView01.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();
        _this.gridView03.initView();

        ACTIONS.dispatch(ACTIONS.userSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.userSearch);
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
                ACTIONS.dispatch(ACTIONS.userSave);
            }
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                fnObj.formView01.clearComponent();
                $("#formUserCd").focus();
                fnObj.gridView02.clear();
                fnObj.gridView03.clear();
                dsToast("사용자 정보를 입력 후 저장하세요.");
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.userRemove);
            }
        });
        axboot.buttonClick(this, "data-grid-view-02-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.applicationAddModal);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.applicationRemove);
            }
        });
        axboot.buttonClick(this, "data-grid-view-03-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.orgAuthAddModal);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.orgAuthRemove);
            }
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        searchObj.orgInit();
    },
    setData: function (data) {
//    	$("[data-ax5select='comSelect']").ax5select("setValue", data.companyCd);
    },
    getData: function () {
        const filter = $("#filter").val();
        return {
            orgIdList: searchObj.orgIdList,
            filter: filter
        };
    },
});

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formId: "",
            formUserCd: "",
            formUserPs: "",
            formUserNm: "",
            formEmail: "",
            formHpNo: "",
            formState: "Y"
        }
    },
    initView: function () {
        this.target = $("#formView01");
        this.model = new ax5.ui.binder();
        this.model.setModel(this.getDefaultData(), this.target);
        this.modelFormatter = new axboot.modelFormatter(this.model);
    },
    getData: function () {
        return this.modelFormatter.getClearData(this.model.get());
    },
    setData: function (data) {
        data.userPs = "";

        data.formId = data.id;
        data.formUserCd = data.userCd;
        data.formUserPs = data.userPs;
        data.formUserNm = data.userNm;
        data.formEmail = data.email;
        data.formHpNo = data.hpNo;
        data.formState = data.state;

        this.model.setModel(data);
        this.modelFormatter.formatting();

        $("[data-ax-path='formUserCd']").attr('readonly', true);
    },
    clear: function () {
        this.model.setModel(this.getDefaultData());
        $("[data-ax-path='formUserCd']").attr('readonly', false);
    },
    clearComponent: function () {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.id = "";
        data.formId = data.id;
        this.model.setModel(data);

        $("[data-ax-path='formUserCd']").attr('readonly', false);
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
                    key: "userCd",
                    label: "아이디",
                    width: 130,
                    sortable: true,
                    align: "center",
                    styleClass: "column-highlight"
                },
                {key: "userNm", label: "사용자 명", width: 130, sortable: true, align: "center"},
                {key: "pathName", label: "조직", width: 120, align: "center", sortable: true},
                {key: "email", label: "이메일", width: 120, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 1) {
                        ACTIONS.dispatch(ACTIONS.userDetailSearch, this.item);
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
        this.target.exportExcel("사용자_목록" + getDateString() + ".xls");
    }
});

fnObj.gridView02 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-02"]'),
            columns: [
                {key: "applicationId", label: "applicationId", width: 0, align: "center", sortable: true},
                {
                    key: "name", label: "Name", width: 130, align: "center", sortable: true,
                    formatter: function () {
                        const applicationId = this.item.applicationId;
                        const find = applicationList.find(n => n.value === applicationId);
                        return find ? find.text : "";
                    }
                },
                {
                    key: "authId", label: "Auth", width: 200, align: "center", styleClass: "column-highlight",
                    formatter: function () {
                        const authId = this.item.authId;
                        const find = authList.find(n => n.value === authId);
                        return find ? find.text : "Empty";
                    }
                },
                {key: "sort", label: "Sort", width: 50, align: "center", editor: "number"}
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 2) {
                        ACTIONS.dispatch(ACTIONS.applicationAuthChangeModal, this);
                    } else {
                        this.self.select(this.dindex);
                    }
                },
                onDataChanged: function () {
                    if (this.key === "sort") {
                        const body = {
                            userId: this.item.userId,
                            applicationId: this.item.applicationId,
                            sort: this.value,
                        };
                        axboot.ajax({
                            type: "PUT",
                            url: "/api/v1/system/user/application",
                            cache: false,
                            data: JSON.stringify(body),
                            options: {nomask: true},
                            callback: function (res) {
                                dsToast("정렬이 저장됐습니다.");
                            }
                        });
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
                {key: "id", label: "Id", width: 0, align: "center", sortable: true},
                {key: "pathName", label: "조직", width: 300, align: "center", sortable: true},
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