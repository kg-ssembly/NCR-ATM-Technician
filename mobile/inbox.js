
// This function is called each time the view is loaded
function init() {
    refreshList();
}

function refreshList() {
    view.jobs = user.jobs.where("(status < ? and status != ?) or status = ?", 4, 1, null).orderBy("-sort_year", "-sort_month", "-sort_day","-created_at");
}

function goJob(job) {
    if (job.status < 1) {
        return link.acceptReject(job);
    } else { // Already Started
        return link.jobOverview(job);
    }
}
    