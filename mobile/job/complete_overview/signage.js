
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
    view.consumables = view.job.consumables.orderBy("name");
    view.parts = view.job.parts.orderBy("name");
  
}

function goContinue() {
    switch (view.job.job_type.valueOf()) {
        case 1: // Installation
            return link.installation(view.job);
        case 5: // Relocation
            return link.installation(view.job);
        default: 
            return link.service(view.job);
    }
}

function goPhotos() {
    dialog(view.job.pictures);
    if (view.job.pictures.count() == 0) {
        return dialog("Alert", "This job has no photos");
    } else {
        return link.photos(view.job);
    }
}