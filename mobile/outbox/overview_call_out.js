
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
    view.parts = view.job.parts.orderBy("name");
    view.consumables = view.job.consumables.orderBy("name");
  
}

function goPhotos() {
    if (view.job.pictures.count() == 0) {
        return dialog("Alert", "This job has no photos");
    } else {
        return link.photos(view.job);
    }
}

function archiveJob() {
    var reallyArchive = confirmDialog("Achive Job?", "Are you sure you want to archive this job?", "YES", "NO");
    if (reallyArchive) {
        view.job.archived = 1;
        view.job.save();
        return dismiss();
    }
}