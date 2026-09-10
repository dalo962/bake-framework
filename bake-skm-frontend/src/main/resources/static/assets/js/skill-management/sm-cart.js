let tenantList = [];
let skillLevelList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    pageSearch: function (caller, act, data) {
        ACTIONS.dispatch(ACTIONS.userSearch);
        ACTIONS.dispatch(ACTIONS.cartSearch);
    },
    userSearch: function (caller, act, data) {
        console.log(caller.searchView01.getData());
        axboot.ajax({
            type: "GET",
            url: "/api/v1/skill-management/cart/user",
            cache: false,
            data: caller.searchView01.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
    userSkillSearchModal: function (caller, act, data) {
        const dbid = data.personId;
        const name = data.userNm;

        dsModal({
            progCd: 'sm-user-skill-modal',
            width: 600,
            height: 900,
            sendData: {
                parentId: dbid,
                parentName: name
            },
            callback: function (data) {
                
            }
        });
    },
    cartSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/skill-cart",
            cache: false,
            data: caller.searchView02.getData(),
            callback: function (res) {
                caller.gridView02.setData(res.list);
            }
        });
    },
    cartSkillSearchModal: function (caller, act, data) {
        const dbid = data.dbid;
        const name = data.name;

        dsModal({
            progCd: 'sm-cart-skill-modal',
            width: 600,
            height: 900,
            sendData: {
                parentId: dbid,
                parentName: name
            },
            callback: function (data) {
            }
        });
    },
    defaultCartAdd: function (caller, act, data) {
        const userList = caller.gridView01.getData("selected");
        const cartList = caller.gridView02.getData("selected");

        if(userList.length === 0) {
            dsToast("상담사를 선택해주세요.");
            return;
        }
        if(cartList.length === 0) {
            dsToast("카트를 선택해주세요.");
            return;
        }

        dsConfirm("대표카트를 추가하시겠습니까?", function () {
            const body = {
                cartList: cartList,
                userList: userList
            };
            axboot.ajax({
                type: "POST",
                url: "/api/v1/skill-management/cart/default",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("대표카트가 정상적으로 등록되었습니다.");
                    ACTIONS.dispatch(ACTIONS.userSearch);
                }
            });
        });
    },
    defaultCartRecovery: function (caller, act, data) {
        const userList = caller.gridView01.getData("selected");

        if(userList.length === 0) {
            dsToast("상담사를 선택해주세요.");
            return;
        }
        if(!userList.every(n=>n.defaultCartId)) {
            dsToast("대표카트를 등록해주세요.");
            return;
        }

        dsConfirm("대표카트로 원복하시겠습니까?", function () {
            const body = {
                userList: userList
            };
            axboot.ajax({
                type: "PUT",
                url: "/api/v1/skill-management/cart/default",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("대표카트로 정상적으로 원복되었습니다.");
                    ACTIONS.dispatch(ACTIONS.userSearch);
                }
            });
        });
    },
    applyCartAdd: function (caller, act, data) {
        const userList = caller.gridView01.getData("selected");
        const cartList = caller.gridView02.getData("selected");

        if(userList.length === 0) {
            dsToast("상담사를 선택해주세요.");
            return;
        }
        if(cartList.length === 0) {
            dsToast("카트를 선택해주세요.");
            return;
        }

        dsConfirm("카트를 부여하시겠습니까?", function () {
            const body = {
                cartList: cartList,
                userList: userList
            };
            axboot.ajax({
                type: "POST",
                url: "/api/v1/skill-management/cart/apply",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("카트가 정상적으로 부여되었습니다.");
                    ACTIONS.dispatch(ACTIONS.userSearch);
                }
            });
        });
    },

    applyCartReserve: function (caller, act, data) {
        const userList = caller.gridView01.getData("selected");
        const cartList = caller.gridView02.getData("selected");

        if(userList.length === 0) {
            dsToast("상담사를 선택해주세요.");
            return;
        }
        if(cartList.length === 0) {
            dsToast("카트를 선택해주세요.");
            return;
        }
        const search = caller.searchView03.getData();
        dsConfirm("카트 부여를 예약하시겠습니까?", function () {
            const body = {
                cartList: cartList,
                userList: userList,
                reserveAt: search.reserveAt,
                actionType: 'CART_APPLY'
            };
            console.log(body);
            axboot.ajax({
                type: "POST",
                url: "/api/v1/skill-management/reserve/direct",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("정상적으로 예약되었습니다.");
                }
            });
        });
    },
    recoveryCartReserve: function (caller, act, data) {
        const userList = caller.gridView01.getData("selected");

        if(userList.length === 0) {
            dsToast("상담사를 선택해주세요.");
            return;
        }

        const nDefaultUser = userList.find(n=> (n.defaultCartId == null || n.defaultCartId == ''));
        if(nDefaultUser) {
            dsToast("대표그룹이 없는 상담사를 선택하셨습니다.");
            return;
        }

        dsConfirm("대표그룹 원복을 예약하시겠습니까?", function () {
            const search = caller.searchView03.getData();
            const body = {
                userList: userList,
                reserveAt: search.reserveAt,
                actionType: 'CART_RECOVERY'
            };
            axboot.ajax({
                type: "POST",
                url: "/api/v1/skill-management/reserve/direct",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("정상적으로 예약되었습니다.");
                }
            });
        });
    }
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
        _this.searchView01.initView();
        _this.searchView02.initView();
        _this.searchView03.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();

        ACTIONS.dispatch(ACTIONS.userSearch);
        ACTIONS.dispatch(ACTIONS.cartSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.pageSearch);
            }
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.userSearch);
            },
            "register": function () {
                ACTIONS.dispatch(ACTIONS.defaultCartAdd);
            },
            "recovery": function () {
                ACTIONS.dispatch(ACTIONS.defaultCartRecovery);
            },
            "add": function () {
                ACTIONS.dispatch(ACTIONS.applyCartAdd);
            },
        });
        axboot.buttonClick(this, "data-grid-view-02-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.cartSearch);
            },
        });
        axboot.buttonClick(this, "data-search-view-03-btn", {
            "recovery": function () {
                ACTIONS.dispatch(ACTIONS.recoveryCartReserve);
            },
            "add": function () {
                ACTIONS.dispatch(ACTIONS.applyCartReserve);
            },
        });
    }
});

fnObj.searchView01 = axboot.viewExtend(axboot.searchView, {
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

fnObj.searchView02 = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        $("[data-ax5select='searchTenant']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    ACTIONS.dispatch(ACTIONS.cartSearch);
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
        const filter = $("#filter02").val();
        return {
            tenantId: tenantId,
            filter: filter
        }
    }
});

fnObj.searchView03 = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        searchObj.dateInit();

        let hourList = [];
        let minuteList = [];
        for(let i = 0; i<24; i++) {
            hourList.push({
                text:String(i).padStart(2,'0'),
                value:i
            });
        }
        for(let i = 0; i<60; i++) {
            if(i%5 === 0) {
                minuteList.push({
                    text:String(i).padStart(2,'0'),
                    value:i
                });
            }
        }
        $("[data-ax5select='reserveHour']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: hourList,
        });
        $("[data-ax5select='reserveMinute']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: minuteList,
        });
    },
    setData: function (data) {
    },
    getData: function () {
        const reserveDate = $("#startDate").val();
        const reserveHour = $("[data-ax5select='reserveHour']").ax5select("getValue")[0].value;
        const reserveMinute = $("[data-ax5select='reserveMinute']").ax5select("getValue")[0].value;
        return {
            reserveAt: `${reserveDate} ${String(reserveHour).padStart(2,'0')}:${String(reserveMinute).padStart(2,'0')}`,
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
            scroll: true,
            target: $('[data-ax5grid="grid-view-01"]'),
            columns: [
                {key: "id", label: "", width: 0, align: "center", sortable: true},
                {key: "personId", label: "", width: 0, align: "center", sortable: true},
                {key: "pathName", label: "조직", width: 200, align: "center", sortable: true},
                {key: "userCd", label: "ID", width: 130, align: "center", sortable: true, styleClass: "column-highlight"},
                {key: "userNm", label: "이름", width: 130, align: "center", sortable: true},
                {key: "defaultCartName", label: "대표카트", width: 130, align: "center", sortable: true},
                {key: "applyCartName", label: "현재카트", width: 130, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 3) {
                        ACTIONS.dispatch(ACTIONS.userSkillSearchModal, this.item);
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

fnObj.gridView02 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            header: {
                selector: false
            },
            target: $('[data-ax5grid="grid-view-02"]'),
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "tenantId", label: "Tenant", width: 0, align: "center", sortable: true,
                    formatter: function () {
                        const tenant = tenantList.find(n => n.value === this.value);
                        return tenant ? tenant.text : "";
                    }
                },
                {key: "name", label:"Name", width: 130, align:"center", sortable: true, styleClass: "column-highlight"},
                {key: "alias", label: "Alias", width: 130, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 2) {
                        ACTIONS.dispatch(ACTIONS.cartSkillSearchModal, this.item);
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