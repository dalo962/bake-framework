let ref = '';
var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
	modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    }
});

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "close": function () {
               	ACTIONS.dispatch(ACTIONS.modalClose);
           	},
        });
    }
});

fnObj.pageStart = function () {
    ref = $("#v-ref").val();
    $(".ax-body").on("click", function() {
        if((Number(parent.modalObj[ref].target.css("z-index"))+1 != parent.modalZIndex)) {
            console.log(parent.modalZIndex);
            parent.modalObj[ref].target.css("z-index", parent.modalZIndex++);
        }
    });

    this.pageButtonView.initView();
};

function applyIcon(data) {
    ACTIONS.dispatch(ACTIONS.modalCallback, data);
    ACTIONS.dispatch(ACTIONS.modalClose, data);
}