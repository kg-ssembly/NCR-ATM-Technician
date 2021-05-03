
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
  
}

function goContinue() {
    switch (view.job.job_type.valueOf()) {
        case 1: // Installation
            return link.photos(view.job);
        case 2: // Signage
            return link.photos(view.job);
        case 5: // Relocation
            return link.photos(view.job);
        default: 
            return link.photos(view.job);
    }
}