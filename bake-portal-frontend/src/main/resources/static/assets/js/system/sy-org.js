let companyList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    orgSearch: function (caller, act, data) {
        const searchData = caller.searchView.getData();
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/org",
            cache: false,
            data: $.extend(searchData, {excludeCompany: "Y"}),
            callback: function (res) {
                caller.treeView01.setData(searchData, res.list, data);
            }
        });
    },
    orgSave: function (caller, act, data) {
        const body = {
            list: caller.treeView01.getData(),
            deletedList: caller.treeView01.getDeletedList()
        };

        dsConfirm("변경사항을 저장 하시겠습니까?", function () {
            /**
             * 1. 조직 목록 저장 (조직트리)
             */
            //* 1. 조직 목록 저장 (조직트리)
            axboot.ajax({
                type: "POST",
                url: "/api/v1/system/org",
                data: JSON.stringify(body),
                callback: function (res) {
                    caller.treeView01.clearDeletedList();
                    dsToast("조직 목록이 저장 되었습니다.");
                    ACTIONS.dispatch(ACTIONS.orgSearch);
                }
            });
        });
    },
    orgRootAdd: function (caller, act, data) {
        caller.treeView01.addRootNode();
    },

    orgDetailSearch: function (caller, act, data) {
        const id = data.id;
        if (!id) {
            caller.formView01.clear();
            dsConfirm("신규 생성된 조직은 저장 후 편집 할수 있습니다. 지금 저장 하시겠습니까?", function () {
                ACTIONS.dispatch(ACTIONS.orgSave);
            });
            return;
        }

        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/org/" + id,
            cache: false,
            data: {},
            callback: function (res) {
                caller.formView01.setData(res.list[0]);
            }
        });
        ACTIONS.dispatch(ACTIONS.userSearch, {id: id});
    },
    orgDetailClear: function (caller, act, data) {
        caller.formView01.clear();
        caller.gridView01.clear();
    },


    userSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: '/api/v1/system/org/user',
            cache: false,
            data: {id: data.id},
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
    userAddModal: function (caller, act, data) {
        const form = caller.formView01.getData();
        const id = form["formId"];
        if (!id) {
            dsToast("조직을 선택해주세요", "danger");
            return;
        }

        dsModal({
            progCd: 'sy-user-modal',
            width: 800,
            height: 900,
            sendData: {
                parentId: id,
                parentName: form["formOrgName"]
            },
            callback: function (data) {
                const params = {
                    orgUserList: data,
                    id: id
                };
                axboot.ajax({
                    type: "PUT",
                    url: "/api/v1/system/org/user",
                    cache: false,
                    data: JSON.stringify(params),
                    callback: function (res) {
                        dsToast("저장이 완료되었습니다.");
                        ACTIONS.dispatch(ACTIONS.userSearch, {id: id});
                    }
                });
            }
        });
    },
    userRemove: function (caller, act, data) {
        const list = caller.gridView01.getData("selected");
        const form = caller.formView01.getData();
        const id = form["formId"];

        const body = {
            orgUserList: list,
            id: id
        };
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/system/org/user",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.userSearch, {id: id});
                }
            });
        });
    },

    companyAddModal: function (caller, act, data) {
        dsModal({
            progCd: 'sy-company-modal',
            width: 1000,
            height: 900,
            sendData: {},
            callback: function (data) {
            }
        });
    },
});

fnObj.pageStart = function () {
    const _this = this;

    axboot
        .call({
            type: "GET",
            url: "/api/v1/system/org/company",
            data: {},
            callback: function (res) {
                res.list.forEach(function (n) {
                    companyList.push({...n, text: n.orgName, value: n.id});
                });
            }
        })
        .done(function () {
            _this.pageButtonView.initView();
            _this.searchView.initView();
            _this.treeView01.initView();
            _this.formView01.initView();
            _this.gridView01.initView();

            ACTIONS.dispatch(ACTIONS.orgSearch);
        });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.orgSearch);
            },
            "save": function () {
                ACTIONS.dispatch(ACTIONS.orgSave);
            },
            "excel": function () {

            }
        });
        axboot.buttonClick(this, "data-tree-view-01-btn", {
            "form-add": function () {
                ACTIONS.dispatch(ACTIONS.orgRootAdd);
            },
            "addCompany": function () {
                ACTIONS.dispatch(ACTIONS.companyAddModal);
            }
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.userAddModal);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.userRemove);
            }
        });
    }
});

//== view 시작
/**
 * searchView
 */
fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        $("[data-ax5select='searchCompany']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    fnObj.formView01.clear();
                    fnObj.gridView01.clear();
                    ACTIONS.dispatch(ACTIONS.orgSearch);
                }
            },
            options: companyList,
        });
    },
    setData: function (data) {
        $("[data-ax5select='searchCompany']").ax5select("setValue", data.id);
    },
    getData: function () {
        const companyId = $("[data-ax5select='searchCompany']").ax5select("getValue")[0].id;
        return {
            companyId: companyId
        }
    }
});

fnObj.treeView01 = axboot.viewExtend(axboot.treeView, {
    param: {},
    deletedList: [],
    newCount: 0,
    addRootNode: function () {
        const _this = this;
        const parentId = $("[data-ax5select='searchCompany']").ax5select("getValue")[0].id;
        const treeNode = _this.target.zTree.addNodes(null, {
            id: 0,
            pId: 0,
            name: "New Item",
            __created__: true,
            parentId: parentId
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
                            _this.target.zTree.addNodes(
                                treeNode,
                                {
                                    id: 0,
                                    pId: treeNode.id,
                                    name: "New Item",
                                    __created__: true,
                                    companyId: $("[data-ax5select='searchCompany']").ax5select("getValue")[0].value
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
                    ACTIONS.dispatch(ACTIONS.orgDetailSearch, treeNode);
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
            })(this.target.zTree, "id", _data.id);
        }
    },
    getData: function () {
        const tree = this.target.getData();
        const companyId = $("[data-ax5select='searchCompany']").ax5select("getValue")[0].id;
        const convertList = function (_tree, parentId) {
            parentId ??= null;

            const _newTree = [];
            _tree.forEach(function (n, nidx) {
                let item = {};
                if (n.__created__) {
                    item = {
                        __created__: n.__created__,
                        id: n.id,
                        name: n.name,
                        orgCode: n.orgCode,
                        orgName: n.orgName,
                        preParentId: n.parentId,
                        parentId: n.parentId,
                        preSort: nidx,
                        sort: nidx,
                    };
                } else {
                    item = {
                        id: n.id,
                        name: n.name,
                        orgCode: n.orgCode,
                        orgName: n.orgName,
                        preParentId: parentId,
                        parentId: n.parentId,
                        preSort: n.sort,
                        sort: nidx,
                    };
                    if (item.preParentId !== item.parentId || item.preSort !== item.sort) {
                        item.__modified__ = true;
                    }
                }
                if (n.children && n.children.length) {
                    item.children = convertList(n.children, n.id);
                }
                _newTree.push(item);
            });
            return _newTree;
        };
        return convertList(tree, companyId);
    },
    getDeletedList: function () {
        return this.deletedList;
    },
    clearDeletedList: function () {
        this.deletedList = [];
    },
    deselectNode: function () {
        ACTIONS.dispatch(ACTIONS.orgDetailClear);
    }
});

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formId: "",
            formOrgName: "",
            formOrgCode: "",
        };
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
        data.formId = data.id;
        data.formOrgName = data.orgName;
        data.formOrgCode = data.orgCode;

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
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-01"]'),
            columns: [
                {key: "userId", label: "USER", width: 0, align: "center", sortable: true},
                {key: "orgId", label: "ORG", width: 0, align: "center", sortable: true},
                {key: "userCd", label: "아이디", width: 130, sortable: true, align: "center"},
                {key: "userNm", label: "사용자 명", width: 130, sortable: true, align: "center"},
            ],
            body: {
                onClick: function () {
                    this.self.select(this.dindex);
                }
            }
        });

    },
    getData: function (_type) {
        return this.target.getList(_type);
    }
});