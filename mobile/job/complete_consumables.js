
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
    refreshConsumablesList();
}

function addNewConsumable() {
    var consumable = DB.consumable.create();
    consumable.job(view.job);
    consumable.save();
    return editConsumable(consumable);
}

function editConsumable(consumable) {
    return link.goConsumable(consumable);
}

function refreshConsumablesList() {
    view.consumables = view.job.consumables.orderBy("name");
}

function goContinue() {
    switch (view.job.job_type.valueOf()) {
        case 0: // Call Out
            return link.overviewCallOut(view.job);
        case 1: // Installation
            return link.overviewInstallation(view.job);
        case 2: // Signage
            return link.overviewSignage(view.job);
        case 3: // Preventative Maintenance
            return link.overviewCallOut(view.job);
        case 5: // Relocation
            return link.overviewInstallation(view.job);
        default: 
            return link.overviewGeneral(view.job);
    }
}