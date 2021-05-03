
// This function is called each time the view is loaded
function init() {
    refreshList();
}

function refreshList() {
    view.jobs = user.jobs.where("status = ?", 4).orderBy("-sort_year", "-sort_month", "-sort_day");
}

function goJob(job) {
    switch (job.job_type.valueOf()) {
        case 0: // Call Out
            return link.overviewCallOut(job);
        case 1: // Installation
            return link.overviewInstallation(job);
        case 2: // Signage
            return link.overviewSignage(job);
        case 3: // Preventative Maintenance
            return link.overviewCallOut(job);
        case 5: // Relocation
            return link.overviewInstallation(job);
        default: 
            return link.overviewGeneral(job);
    }
}
    