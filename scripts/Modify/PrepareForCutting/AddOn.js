include("PrepareForCutting.js");

function AddOn(guiAction) {
    EAction.call(this, guiAction);
}

AddOn.prototype = new EAction();

AddOn.init = function() {
    PrepareForCutting.init();
};

AddOn.prototype.beginEvent = function() {
    EAction.prototype.beginEvent.call(this);

    var action = new RGuiAction(qsTr("Prepare for Cutting"), EAction.getMainWindow());
    action.setScriptFile(PrepareForCutting.includeBasePath + "/PrepareForCutting.js");
    action.setGroupSortOrder(14000);
    action.setSortOrder(100);
    action.setWidgetNames(["ModifyMenu"]);
    action.setDefaultShortcut(new QKeySequence("h,j"));
    action.init();
};
