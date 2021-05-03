
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
    refreshPartsList();
}

function addNewPart() {
    var part = DB.part.create();
    part.job(view.job);
    part.save();
    return editPart(part);
}

function editPart(part) {
    return link.goPart(part);
}

function refreshPartsList() {
    view.parts = view.job.parts.orderBy("name");
}

function goContinue() {
    switch (view.job.job_type.valueOf()) {
        case 0: // Call Out
            if (view.parts.count() > 0) { // Parts have been added
                return link.signal(view.job);
            } else {
                return dialog("Alert", "You need to add at least one part used during this job");
            }
            break;
        case 2: // Signage
            return link.signage(view.job);
        case 3: // Preventative Maintenance
            return link.signal(view.job);
        default: 
            return link.signal(view.job);
    }
}