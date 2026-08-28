let applicationList = [];
let programList = [];
let authList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    menuSearch: function (caller, act, data) {
        const searchData = caller.searchView.getData();
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/menu",
            cache: false,
            data: searchData,
            callback: function (res) {
                caller.treeView01.setData(searchData, res.list, data);
            }
        });
    },
    menuSave: function (caller, act, data) {
        const formData1 = caller.formView01.getData();
        const formData2 = caller.formView02.getData();
        const progCd = formData1["progCd"]
        const menuId = formData2["formMenuId"];

        dsConfirm("변경사항을 저장 하시겠습니까?", function () {
            /**
             * 1. 메뉴 목록 저장 (메뉴트리)
             * 2. 메뉴 상세 저장 (메뉴설정, 프로그램설정)
             * 3. 권한 그룹 설정 저장
             * 4. FormView 재조회
             */
                //* 1. 메뉴 목록 저장 (메뉴트리)
            const body = {
                    list: caller.treeView01.getData(),
                    deletedList: caller.treeView01.getDeletedList()
                };
            axboot.ajax({
                type: "POST",
                url: "/api/v1/system/menu",
                data: JSON.stringify(body),
                callback: function (res) {
                    caller.treeView01.clearDeletedList();
                    dsToast("메뉴 목록이 저장 되었습니다.");
                    //* 2. 메뉴 상세 저장 (메뉴설정, 프로그램설정)
                    if (menuId) {
                        const body2 = {
                            menuId: menuId,
                            progCd: progCd,
                            popup: formData2["formPopup"]
                        };
                        axboot.ajax({
                            type: "POST",
                            url: "/api/v1/system/menu/" + menuId,
                            data: JSON.stringify(body2),
                            callback: function (res) {
                                dsToast("메뉴 설정이 저장 되었습니다.");
                                if (data && data.callback) {
                                    data.callback();
                                } else {
                                    ACTIONS.dispatch(ACTIONS.menuSearch, {menuId: menuId});
                                    //* 3. 권한 그룹 설정 저장
                                    if (progCd) {
                                        axboot.ajax({
                                            type: "POST",
                                            url: "/api/v1/system/menu/auth/group",
                                            cache: false,
                                            data: JSON.stringify(caller.gridView01.getData()),
                                            callback: function (res) {
                                                dsToast("권한 그룹 설정이 저장 되었습니다.");
                                                //* 4. FormView 재조회
                                                axboot.ajax({
                                                    type: "GET",
                                                    url: "/api/v1/system/menu/" + menuId,
                                                    cache: false,
                                                    data: {},
                                                    callback: function (res) {
                                                        caller.formView01.setData(res.list[0]);
                                                        caller.formView02.setData(res.list[0]);
                                                    }
                                                });
                                            }
                                        });
                                    }
                                }
                            }
                        });
                    } else {
                        ACTIONS.dispatch(ACTIONS.menuSearch, {menuId: menuId});
                        caller.formView01.clear();
                        caller.formView02.clear();
                    }
                }
            });
        });
    },
    menuDetailSearch: function (caller, act, data) {
        if (typeof data.menuId === "undefined") {
            caller.formView01.clear();
            caller.formView02.clear();
            dsConfirm("신규 생성된 메뉴는 저장 후 편집 할수 있습니다. 지금 저장 하시겠습니까?", function () {
                ACTIONS.dispatch(ACTIONS.menuSave);
            });
            return;
        }

        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/menu/" + data.menuId,
            cache: false,
            data: {},
            callback: function (res) {
                caller.formView01.setData(res.list[0]);
                caller.formView02.setData(res.list[0]);
            }
        });
    },
    menuDetailClear: function (caller, act, data) {
        caller.formView01.clear();
        caller.formView02.clear();
        caller.gridView01.clear();
    },
    menuRootAdd: function (caller, act, data) {
        caller.treeView01.addRootNode();
    },
    authGroupSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/menu/auth/group",
            cache: false,
            data: data,
            callback: function (res) {
                const list = [];
                const resProgram = res.list[0].program;
                if (resProgram) {
                    const resList = res.list[0].list;
                    authList.forEach(function (g) {
                        let item = {
                            authId: g.authId,
                            grpAuthCd: g.grpAuthCd,
                            grpAuthNm: g.grpAuthNm,
                            useYn: "N",
                            schAh: "N",
                            savAh: "N",
                            exlAh: "N",
                            delAh: "N",
                            fn1Ah: "N",
                            fn2Ah: "N",
                            fn3Ah: "N",
                            fn4Ah: "N",
                            fn5Ah: "N",
                            menuId: data.menuId
                        };

                        resList.forEach(function (n) {
                            if (n.grpAuthCd === item.grpAuthCd) {
                                $.extend(item, {
                                    authId: n.authId,
                                    useYn: "Y",
                                    schAh: n.schAh || "N",
                                    savAh: n.savAh || "N",
                                    exlAh: n.exlAh || "N",
                                    delAh: n.delAh || "N",
                                    fn1Ah: n.fn1Ah || "N",
                                    fn2Ah: n.fn2Ah || "N",
                                    fn3Ah: n.fn3Ah || "N",
                                    fn4Ah: n.fn4Ah || "N",
                                    fn5Ah: n.fn5Ah || "N"
                                });
                            }
                        });

                        if (resProgram) {
                            $.extend(item, {
                                program_schAh: resProgram.schAh || "N",
                                program_savAh: resProgram.savAh || "N",
                                program_exlAh: resProgram.exlAh || "N",
                                program_delAh: resProgram.delAh || "N",
                                program_fn1Ah: resProgram.fn1Ah || "N",
                                program_fn2Ah: resProgram.fn2Ah || "N",
                                program_fn3Ah: resProgram.fn3Ah || "N",
                                program_fn4Ah: resProgram.fn4Ah || "N",
                                program_fn5Ah: resProgram.fn5Ah || "N"
                            });
                        }
                        list.push(item);
                    });
                }
                caller.gridView01.setData(list);
            }
        });
    },
    programSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/program",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                programList = [];
                res.list.forEach(function (n) {
                    programList.push({
                        value: n.progCd, text: n.progNm + "(" + n.progCd + ")",
                        progCd: n.progCd, progNm: n.progNm,
                        data: n
                    });
                });

                if (data) {
                    data();
                } // callback 실행
            }
        });
    },
    authSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/auth",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                authList = [];
                res.list.forEach(function (n) {
                    authList.push({
                        value: n.name, text: n.alias + "(" + n.name + ")",
                        grpAuthCd: n.name, grpAuthNm: n.alias, authId: n.id,
                        data: n
                    });
                });
            }
        });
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
    }).call({
        type: "GET",
        url: "/api/v1/system/auth",
        data: function () {
            return {
                applicationId: applicationList[0].value
            };
        },
        callback: function (res) {
            res.list.forEach(function (n) {
                authList.push({
                    value: n.name, text: n.alias + "(" + n.name + ")",
                    grpAuthCd: n.name, grpAuthNm: n.alias, authId: n.id,
                    data: n
                });
            });
        }
    }).done(function () {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.treeView01.initView();
        _this.gridView01.initView();

        ACTIONS.dispatch(ACTIONS.programSearch, function () {
            _this.formView01.initView();
            _this.formView02.initView();
        });
        ACTIONS.dispatch(ACTIONS.menuSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.menuSearch);
            },
            "save": function () {
                ACTIONS.dispatch(ACTIONS.menuSave);
            },
        });
        axboot.buttonClick(this, "data-tree-view-01-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.menuRootAdd);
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
                    ACTIONS.dispatch(ACTIONS.menuSearch);
                    ACTIONS.dispatch(ACTIONS.programSearch, function () {
                        fnObj.formView01.setComboBox();
                    });
                    ACTIONS.dispatch(ACTIONS.authSearch);
                    fnObj.formView01.clear();
                    fnObj.formView02.clear();
                    fnObj.gridView01.clear();
                }
            },
            options: applicationList,
        });
    },
    setData: function (data) {
        $("[data-ax5select='searchApplication']").ax5select("setValue", data.applicationId);
    },
    getData: function () {
        const applicationId = $("[data-ax5select='searchApplication']").ax5select("getValue")[0].value;
        return {
            applicationId: applicationId
        }
    }
});


fnObj.treeView01 = axboot.viewExtend(axboot.treeView, {
    param: {},
    deletedList: [],
    newCount: 0,
    addRootNode: function () {
        const _this = this;

        const treeNode = _this.target.zTree.addNodes(null, {
            id: "_isnew_" + (++_this.newCount),
            pId: 0,
            name: "New Item",
            __created__: true,
            // menuGrpCd: _this.param.menuGrpCd,
            applicationId: $("[data-ax5select='searchApplication']").ax5select("getValue")[0].value
        });

        if (treeNode) {
            _this.target.zTree.editName(treeNode[0]);
        }
        fnObj.treeView01.deselectNode();
    },
    initView: function () {
        const _this = this;

        this.target = axboot.treeBuilder($('[data-z-tree="tree-view-01"]'), {
            view: {
                dblClickExpand: false,
                addHoverDom: function (treeId, treeNode) {
                    const sObj = $("#" + treeNode.tId + "_span");
                    let $BtnBefore = $("#addBtn_" + treeNode.tId);
                    if (treeNode.editNameFlag || $BtnBefore.length > 0) return;

                    const addStr = "<span class='button add' id='addBtn_" + treeNode.tId
                        + "' title='add node' onfocus='this.blur();'></span>";
                    sObj.after(addStr);

                    const $BtnAfter = $("#addBtn_" + treeNode.tId);
                    if ($BtnAfter) {
                        $BtnAfter.bind("click", function () {
                            console.log("click");
                            _this.target.zTree.addNodes(
                                treeNode,
                                {
                                    id: "_isnew_" + (++_this.newCount),
                                    pId: treeNode.id,
                                    name: "New Item",
                                    __created__: true,
                                    applicationId: $("[data-ax5select='searchApplication']").ax5select("getValue")[0].value
                                }
                            );
                            _this.target.zTree.selectNode(treeNode.children[treeNode.children.length - 1]);
                            _this.target.editName();
                            fnObj.treeView01.deselectNode();
                        });
                    }
                },
                removeHoverDom: function (treeId, treeNode) {
                    $("#addBtn_" + treeNode.tId).unbind().remove();
                }
            },
            edit: {
                enable: true,
                editNameSelectAll: true
            },
            callback: {
                beforeDrag: function () {
                    //return false;
                },
                onClick: function (e, treeId, treeNode, isCancel) {
                    ACTIONS.dispatch(ACTIONS.menuDetailSearch, treeNode);
                },
                onRename: function (e, treeId, treeNode, isCancel) {
                    treeNode.__modified__ = true;
                },
                onRemove: function (e, treeId, treeNode, isCancel) {
                    if (!treeNode.__created__) {
                        treeNode.__deleted__ = true;
                        _this.deletedList.push(treeNode);
                    }
                    fnObj.treeView01.deselectNode();
                },
            }
        }, []);
    },
    setData: function (_searchData, _tree, _data) {
        this.param = $.extend({}, _searchData);
        this.target.setData(_tree);

        if (_data) {
            (function (_tree, _keyName, _key) {
                const nodes = _tree.getNodes();
                const findNode = function (_arr) {
                    let i = _arr.length;
                    while (i--) {
                        if (_arr[i][_keyName] === _key) {
                            _tree.selectNode(_arr[i]);
                        }
                        if (_arr[i].children && _arr[i].children.length > 0) {
                            findNode(_arr[i].children);
                        }
                    }
                };
                findNode(nodes);
            })(this.target.zTree, "menuId", _data.menuId);
        }
    },
    getData: function () {
        const _this = this;
        const tree = this.target.getData();
        const convertList = function (_tree, parentId) {
            parentId ??= null;

            const _newTree = [];
            _tree.forEach(function (n, nidx) {
                let item = {};
                if (n.__created__ || n.__modified__) {
                    item = {
                        __created__: n.__created__,
                        __modified__: n.__modified__,
                        menuId: n.menuId,
                        menuGrpCd: _this.param.menuGrpCd,
                        menuNm: n.name,
                        preParentId: n.parentId,
                        parentId: n.parentId,
                        preSort: nidx,
                        sort: nidx,
                        progCd: n.progCd,
                        menuLevel: n.level,
                        applicationId: n.applicationId
                    };
                } else {
                    item = {
                        menuId: n.menuId,
                        menuGrpCd: n.menuGrpCd,
                        menuNm: n.name,
                        preParentId: parentId,
                        parentId: n.parentId,
                        preSort: n.sort,
                        sort: nidx,
                        progCd: n.progCd,
                        menuLevel: n.level,
                        applicationId: n.applicationId
                    };
                    if (item.preParentId !== item.parentId || item.preSort !== item.sort) {
                        item.__modified__ = true;
                    }
                }
                if (n.children && n.children.length) {
                    item.children = convertList(n.children, n.menuId);
                }
                _newTree.push(item);
            });
            return _newTree;
        };
        return convertList(tree);
    },
    getDeletedList: function () {
        return this.deletedList;
    },
    clearDeletedList: function () {
        this.deletedList = [];
    },
    updateNode: function (data) {
        const treeNodes = this.target.getSelectedNodes();
        if (treeNodes[0]) {
            treeNodes[0].progCd = data.progCd;
        }
    },
    deselectNode: function () {
        ACTIONS.dispatch(ACTIONS.menuDetailClear);
    }
});

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            progCd: "",
            progNm: "",
        };
    },
    initView: function () {
        this.target = $("#formView01");
        this.model = new ax5.ui.binder();
        this.model.setModel(this.getDefaultData(), this.target);
        this.modelFormatter = new axboot.modelFormatter(this.model);

        this.setComboBox();
    },
    setComboBox: function () {
        const _this = this;
        const $old = $('[data-ax5combobox]');
        const $new = $(`<div data-ax5combobox="progNm" data-ax5combobox-config='{size: "", editable: false, multiple: false}'></div>`);

        $old.replaceWith($new);
        this.combobox = $new.ax5combobox({
            options: programList,
            onChange: function (event) {
                const menuId = $("#formMenuId").val();
                if (menuId) {
                    if (this.value[0]) {
                        _this.model.set("progCd", this.value[0].progCd);
                        _this.model.set("progNm", this.value[0].progNm);

                        fnObj.gridView01.clear();
                    } else {
                        if (_this.model.get("progCd")) {
                            _this.model.set("progCd", "");
                            _this.model.set("progNm", "");
                            _this.combobox.ax5combobox("close");

                            fnObj.gridView01.clear();
                        }
                    }
                } else {
                    _this.combobox.ax5combobox("setValue", []);
                    dsToast("좌측 메뉴를 선택해주세요.", "danger");
                }
            }
        });
    },
    getData: function () {
        return this.modelFormatter.getClearData(this.model.get());
    },
    setData: function (data) {
        const _data = this.getDefaultData();
        this.combobox.ax5combobox("setValue", []);
        fnObj.gridView01.clear();

        _data.menuId = data.menuId;
        _data.formMenuNm = data.menuNm;
        if (data.progCd) {
            const progIndex = ax5.util.search(programList, function () {
                return this.progCd === data.progCd;
            });
            const prog = programList[progIndex];

            _data.progCd = prog.progCd;
            _data.progNm = prog.progNm;
            this.combobox.ax5combobox("setValue", _data.progCd);
            ACTIONS.dispatch(ACTIONS.authGroupSearch, {menuId: data.menuId});
        } else {
            _data.progCd = '';
            _data.progNm = '';
        }

        this.model.setModel(_data);
        this.modelFormatter.formatting();
    },
    clear: function () {
        this.model.setModel(this.getDefaultData());
        this.combobox.ax5combobox("setValue", []);
    }
});

fnObj.formView02 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formApplicationId: 0,
            formMenuId: "",
            formMenuNm: "",
            formState: "Y"
        }
    },
    initView: function () {
        this.target = $("#formView02");
        this.model = new ax5.ui.binder();
        this.model.setModel(this.getDefaultData(), this.target);
        this.modelFormatter = new axboot.modelFormatter(this.model);
    },
    getData: function () {
        return this.modelFormatter.getClearData(this.model.get());
    },
    setData: function (data) {
        data.formMenuId = data.menuId;
        data.formMenuNm = data.menuNm;
        data.formPopup = data.popup;

        this.model.setModel(data);
        this.modelFormatter.formatting();
    },
    clear: function () {
        this.model.setModel(this.getDefaultData());
    }
});

fnObj.gridView01 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showLineNumber: false,
            showRowSelector: false,
            frozenColumnIndex: 0,
            target: $('[data-ax5grid="grid-view-01"]'),
            columns: [
                {key: "authId", label: "권한 ID", width: 0, align: "center"},
                {key: "grpAuthCd", label: "권한그룹 코드", width: 100, align: "center"},
                {key: "grpAuthNm", label: "권한그룹 명", width: 160, align: "left"},
                {key: "useYn", label: "권한적용", editor: "checkYn"},
                {key: "schAh", label: "조회", width: 50, align: "center", editor: "menu-program-auth-checkYn"},
                {key: "savAh", label: "저장", width: 50, align: "center", editor: "menu-program-auth-checkYn"},
                {key: "exlAh", label: "엑셀", width: 50, align: "center", editor: "menu-program-auth-checkYn"},
                {key: "delAh", label: "삭제", width: 50, align: "center", editor: "menu-program-auth-checkYn"},
                {key: "fn1Ah", label: "FN1", width: 50, align: "center", editor: "menu-program-auth-checkYn"},
                {key: "fn2Ah", label: "FN2", width: 50, align: "center", editor: "menu-program-auth-checkYn"},
                {key: "fn3Ah", label: "FN3", width: 50, align: "center", editor: "menu-program-auth-checkYn"},
                {key: "fn4Ah", label: "FN4", width: 50, align: "center", editor: "menu-program-auth-checkYn"},
                {key: "fn5Ah", label: "FN5", width: 50, align: "center", editor: "menu-program-auth-checkYn"}
            ],
        });
    },
    getData: function (_type) {
        return this.target.getList(_type);
    },
});