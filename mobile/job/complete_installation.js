
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
  
}

function goContinue() {
    switch (view.job.job_type.valueOf()) {
        case 1: // Installation
            return link.signal(view.job);
        case 5: // Relocation
            return link.signal(view.job);
        default: 
            return link.signal(view.job);
    }
}