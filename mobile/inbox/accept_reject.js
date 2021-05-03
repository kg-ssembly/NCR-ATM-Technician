
// This function is called each time the view is loaded
function init() {
    
}

function goAccept() {
    view.job.status = 0;
    view.job.save();
    user.current_job(view.job);
    user.changed_current = 1;
    user.save();
    return link.dispatch(view.job, 1);
}

//Reject function removed
/*function goReject() {
    view.job.status = 1;
    view.job.rejected_at = new Date();
    view.job.save();
    return link.home();
}*/