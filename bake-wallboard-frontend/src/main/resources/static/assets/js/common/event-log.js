$(document).ready(function() {
    const menuId = $("#v-menuId").val();
    const body = {
        menuId: menuId,
        eventType: "PAGE_VIEW"
    };
    axboot.ajax({
        type: "POST",
        url: PORTAL_BACKEND_URL+"/api/v1/event/log",
        cache: false,
        data: JSON.stringify(body),
        callback: function (res) {
        }
    });
});