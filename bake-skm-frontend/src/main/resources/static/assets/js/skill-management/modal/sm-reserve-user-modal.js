let ref = '';
let parentId = 0;

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },

    pageSearch: function (caller, act, data) {
        axboot
            .call({
                type: "GET",
                url: "/api/v1/skill-management/cart/user",
                cache: false,
                data: caller.searchView.getData(),
                callback: function (res) {
                    caller.gridView02.setData(res.list);
                }
            })
            .call({
                type: "GET",
                url: "/api/v1/skill-management/reserve/user/"+parentId,
                cache: false,
                data: {},
                callback: function (res) {
                    caller.gridView01.setData(res.list);
                }
            })
            .done(function(){
                const userList = caller.gridView02.getData();
                const ownList = caller.gridView01.getData();

                ownList.forEach(n => {
                    const user = userList.find(m => n.id === m.id);
                    caller.gridView02.target.select(user.__index);
                });

                caller.gridView02.removeRow();
            });
    },
    reserveUserSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/skill-management/reserve/user/"+parentId,
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
    userSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/skill-management/cart/user",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView02.setData(res.list);

                const userList = caller.gridView02.getData();
                const ownList = caller.gridView01.getData();

                ownList.forEach(n => {
                    const user = userList.find(m => n.id === m.id);
                    if(user) {
                        caller.gridView02.target.select(user.__index);
                    }
                });

                caller.gridView02.removeRow();
            }
        });
    },

    addUserToReserve: function (caller, act, data) {
        const addUserList = caller.gridView02.getData("selected");
        if(addUserList.length === 0) {
            dsToast("추가할 상담사을 선택해주세요.");
            return;
        }

        addUserList.forEach(n => {
            caller.gridView01.addRow(n);
        });
        caller.gridView02.removeRow();

        caller.gridView01.clearSelect();
        caller.gridView02.clearSelect();
    },
    removeUserToReserve: function (caller, act, data) {
        const removeUserList = caller.gridView01.getData("selected");
        if(removeUserList.length === 0) {
            dsToast("제거할 상담사을 선택해주세요.");
            return;
        }

        removeUserList.forEach(n => {
            caller.gridView02.addRow(n);
        });
        caller.gridView01.removeRow();

        caller.gridView01.clearSelect();
        caller.gridView02.clearSelect();
    },
    saveUserToReserve: function (caller, act, data) {
        const userList = caller.gridView01.getData();

        const body = userList;
        ACTIONS.dispatch(ACTIONS.modalCallback, body);
        ACTIONS.dispatch(ACTIONS.modalClose);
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

    parentId = parent.modalObj[ref].getData().parentId;
    $("#pageName").text("상담사 선택");

    setTimeout(function (){
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();

        ACTIONS.dispatch(ACTIONS.pageSearch);
    }, 100);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.userSearch);
            },
            "close": function () {
                ACTIONS.dispatch(ACTIONS.modalClose);
            },
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.addUserToReserve);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.removeUserToReserve);
            },
            "save": function () {
                dsConfirm("변경사항을 저장하시겠습니까?", function () {
                    ACTIONS.dispatch(ACTIONS.saveUserToReserve);
                });
            },
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        searchObj.orgInit();
    },
    setData: function (data) {
    },
    getData: function () {
        const orgId = searchObj.orgIdList;
        const filter = $("#filter01").val();
        return {
            orgIdList: orgId,
            filter: filter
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
                {key: "id", label: "", width: 0, align: "center", sortable: true},
                {key: "personId", label: "", width: 0, align: "center", sortable: true},
                {key: "pathName", label: "조직", width: 200, align: "center", sortable: true},
                {key: "userCd", label: "ID", width: 130, align: "center", sortable: true},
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
    addRow: function (_data) {
        this.target.addRow({__created__: true, id: _data.id, personId: _data.personId, pathName: _data.pathName, userCd: _data.userCd,
                            userNm: _data.userNm, defaultCartId: _data.defaultCartId, defaultCartName: _data.defaultCartName,
                            applyCartId: _data.applyCartId, applyCartName: _data.applyCartName}, "last");
        this.target.focus("END");
    },
    removeRow: function () {
        this.target.deleteRow("selected");
    },
    clearSelect: function () {
        this.target.clearSelect();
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

fnObj.gridView02 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-02"]'),
            columns: [
                {key: "id", label: "", width: 0, align: "center", sortable: true},
                {key: "personId", label: "", width: 0, align: "center", sortable: true},
                {key: "pathName", label: "조직", width: 200, align: "center", sortable: true},
                {key: "userCd", label: "ID", width: 130, align: "center", sortable: true},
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
    addRow: function (_data) {
        this.target.addRow({__created__: true, id: _data.id, personId: _data.personId, pathName: _data.pathName, userCd: _data.userCd,
                            userNm: _data.userNm, defaultCartId: _data.defaultCartId, defaultCartName: _data.defaultCartName,
                            applyCartId: _data.applyCartId, applyCartName: _data.applyCartName}, "last");
        this.target.focus("END");
    },
    removeRow: function () {
        this.target.deleteRow("selected");
    },
    clearSelect: function () {
        this.target.clearSelect();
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