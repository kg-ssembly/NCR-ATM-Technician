
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
  
}
function goContinue() {
    
	switch (view.job.job_type.valueOf()) {
        case 0://Call out
            return link.signage(view.job);
        case 1: // Installation
            return link.signage(view.job);
        case 5: // Relocation
            return link.signage(view.job);
        default:
            return link.photos(view.job);
    }
}