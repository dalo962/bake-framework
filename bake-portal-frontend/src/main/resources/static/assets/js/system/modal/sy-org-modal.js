let ref = '';
let parentName = "";
let parentId = 0;

let companyList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },

    orgSearch: function (caller, act, data) {
        const searchData = caller.searchView.getData();
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/org",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.treeView01.setData(searchData, res.list, data);
                ACTIONS.dispatch(ACTIONS.orgAuthSearch);
            }
        });
    },

    orgAuthSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/user/org/auth",
            cache: false,
            data: {id: parentId},
            callback: function (res) {
                res.list.forEach(n => {
                    caller.treeView01.checkById(n.orgId);
                });
            }
        });
    },
    orgAuthSave: function (caller, act, data) {
        let list = caller.treeView01.getCheckedList();
        list.forEach(n => {
            n.orgId = n.id;
        });

        const body = {
            userOrgAuthList: list,
            id: parentId,
            companyId: $("[data-ax5select='searchCompany']").ax5select("getValue")[0].id
        };
        axboot.ajax({
            type: "POST",
            url: "/api/v1/system/user/org/auth",
            cache: false,
            data: JSON.stringify(body),
            callback: function (res) {
                ACTIONS.dispatch(ACTIONS.modalCallback);
                ACTIONS.dispatch(ACTIONS.modalClose);
            }
        });
    },
});

// fnObj 기본 함수 스타트와 리사이즈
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
    parentName = parent.modalObj[ref].getData().parentName;
    $("#pageName").text(parentName);

    axboot.call({
        type: "GET",
        url: "/api/v1/system/org/company",
        data: {},
        callback: function (res) {
            res.list.forEach(function (n) {
                companyList.push({...n, text: n.orgName, value: n.id});
            });
        }
    }).done(function () {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.treeView01.initView();

        ACTIONS.dispatch(ACTIONS.orgSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.orgSearch);
            },
            "close": function () {
                ACTIONS.dispatch(ACTIONS.modalClose);
            },
        });
        axboot.buttonClick(this, "data-tree-view-01-btn", {
            "add": function () {
                dsConfirm(`선택한 조직 권한을 ${parentName}에 추가하시겠습니까?`, function () {
                    ACTIONS.dispatch(ACTIONS.orgAuthSave);
                });
            },
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        $("[data-ax5select='searchCompany']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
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


/**
 * treeView
 */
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
    },
    initView: function () {
        const _this = this;

        this.target = axboot.treeBuilder($('[data-z-tree="tree-view-01"]'), {
            view: {
                dblClickExpand: false,
                addHoverDom: null,
                removeHoverDom: null
            },
            edit: {
                enable: false,
                editNameSelectAll: false
            },
            check: {
                enable: true,
                chkboxType: {
                    "Y": "",
                    "N": ""
                },
            },
            callback: {
                onCheck: _this.onCheck
            }
        }, []);
    },
    onCheck: function (event, treeId, treeNode) {
        const treeObj = $.fn.zTree.getZTreeObj(treeId);

        const children = treeNode.children || [];

        if (treeNode.checked && treeNode.isParent) {

            children.forEach(child => {
                treeObj.checkNode(child, false, true);
                treeObj.setChkDisabled(child, true, false, true);
            });

        } else if (!treeNode.checked && treeNode.isParent) {

            children.forEach(child => {
                treeObj.setChkDisabled(child, false, true, true);
            });
        }
    },
    checkById: function (orgId) {
        const treeObj = fnObj.treeView01.target.zTree;
        const node = treeObj.getNodeByParam("id", orgId);

        if (node) {
            treeObj.checkNode(node, true, true, true);
        }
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
    getCheckedList: function () {
        return this.target.zTree.getCheckedNodes();
    },
});