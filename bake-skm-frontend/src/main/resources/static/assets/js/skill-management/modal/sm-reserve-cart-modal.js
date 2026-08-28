let ref = '';
let parentId = 0;

let tenantList = [];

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
                url: "/api/v1/cme/skill-cart",
                cache: false,
                data: caller.searchView.getData(),
                callback: function (res) {
                    caller.gridView02.setData(res.list);
                }
            })
            .call({
                type: "GET",
                url: "/api/v1/skill-management/reserve/cart/"+parentId,
                cache: false,
                data: {},
                callback: function (res) {
                    caller.gridView01.setData(res.list);
                }
            })
            .done(function(){
                const cartList = caller.gridView02.getData();
                const ownList = caller.gridView01.getData();

                ownList.forEach(n => {
                    const cart = cartList.find(m => n.dbid === m.dbid);
                    caller.gridView02.target.select(cart.__index);
                });

                caller.gridView02.removeRow();
            });
    },
    reserveCartSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/skill-management/reserve/cart/"+parentId,
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
    cartSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/skill-cart",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView02.setData(res.list);

                const cartList = caller.gridView02.getData();
                const ownList = caller.gridView01.getData();

                ownList.forEach(n => {
                    const cart = cartList.find(m => n.dbid === m.dbid);
                    if(cart) {
                        caller.gridView02.target.select(cart.__index);
                    }
                });

                caller.gridView02.removeRow();
            }
        });
    },

    addCartToReserve: function (caller, act, data) {
        const ownCartList = caller.gridView01.getData();
        const addCartList = caller.gridView02.getData("selected");
        if(addCartList.length === 0) {
            dsToast("추가할 카트를 선택해주세요.");
            return;
        }

        if(ownCartList.length > 0) {
            ownCartList.forEach(n => {
                caller.gridView01.target.select(n.__index);
                caller.gridView02.addRow(n);
            });
            caller.gridView01.removeRow();
            caller.gridView02.clearSelect();
        }

        addCartList.forEach(n => {
            caller.gridView02.target.select(n.__index);
            caller.gridView01.addRow(n);
        });
        caller.gridView02.removeRow();
        caller.gridView01.clearSelect();

    },
    removeCartToReserve: function (caller, act, data) {
        const removeCartList = caller.gridView01.getData("selected");
        if(removeCartList.length === 0) {
            dsToast("제거할 카트을 선택해주세요.");
            return;
        }

        removeCartList.forEach(n => {
            caller.gridView02.addRow(n);
        });
        caller.gridView01.removeRow();

        caller.gridView01.clearSelect();
        caller.gridView02.clearSelect();
    },
    saveCartToReserve: function (caller, act, data) {
        const cartList = caller.gridView01.getData();

        const body = cartList;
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
    $("#pageName").text("카트 선택");

    axboot.call({
        type: "GET",
        url: "/api/v1/cme/tenant",
        data: {},
        callback: function (res) {
            res.list.forEach(function (n) {
                tenantList.push({text: n.name, value: n.dbid});
            });
        }
    }).done(function () {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();

        ACTIONS.dispatch(ACTIONS.pageSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.cartSearch);
            },
            "close": function () {
                ACTIONS.dispatch(ACTIONS.modalClose);
            },
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.addCartToReserve);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.removeCartToReserve);
            },
            "save": function () {
                dsConfirm("변경사항을 저장하시겠습니까?", function () {
                    ACTIONS.dispatch(ACTIONS.saveCartToReserve);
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
        const filter = $("#filter").val();
        return {
            tenantId: tenantId,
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
            multipleSelect: false,
            header: {
                selector: false
            },
            target: $('[data-ax5grid="grid-view-01"]'),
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
    addRow: function (_data) {
        this.target.addRow({__created__: true, dbid: _data.dbid, tenantId: _data.tenantId, name: _data.name, alias: _data.alias}, "last");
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
            multipleSelect: false,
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
    addRow: function (_data) {
        this.target.addRow({__created__: true, dbid: _data.dbid, tenantId: _data.tenantId, name: _data.name, alias: _data.alias}, "last");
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