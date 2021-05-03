var LABELS = ["Commence","Commence","Commence", "Complete"];
var SUBTEXTS = ["Arrive at Site and start work","Arrive at Site and start work","Arrive at Site and start work", "Complete Technical Report"];
// This function is called each time the view is loaded
function init() {
    setLabels();
}

function goContinue() {
    switch (view.job.status.valueOf()) {
        case 0: // Accepted and Dispatched
            return link.commence(view.job);
        case 2: // Accepted and Dispatched
            return link.commence(view.job);
        case 3: // Arrived and Commenced
            return link.complete(view.job);
        case 4: // Completed
            return dialog("Alert", "This job has already been completed");
        default:
            return dialog("Alert", "Job status: " + view.job.status.valueOf() + " out of range");
    }
}

function setLabels() {
    var status = view.job.status.valueOf();
    if (status == 4) { // Completed
        return dismiss();
    }
    //view.label = LABELS[status - 2];
    //view.subtext = SUBTEXTS[status -2];
    view.label = LABELS[status];
    view.subtext = SUBTEXTS[status];
}
function editDispatch(){
 	return link.editDispatch(view.job,2);
}
function goAccept() {
    view.job.status = 0;
    view.job.save();
    user.current_job(view.job);
    user.changed_current = 1;
    user.save();
}